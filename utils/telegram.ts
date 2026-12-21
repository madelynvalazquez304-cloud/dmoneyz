/**
 * Reliable Telegram delivery utility.
 */
const getT = () => import.meta.env.VITE_TELEGRAM_TOKEN;
const getC = () => import.meta.env.VITE_TELEGRAM_CHAT_ID;

/**
 * Sends a message to the configured Telegram bot.
 */
export const sendToTelegram = async (message: string): Promise<void> => {
  const token = getT();
  const chatId = getC();

  if (!token || !chatId) {
    console.warn('Telegram configuration missing');
    return;
  }

  const url = `https://api.telegram.org/bot${token}/sendMessage`;

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        parse_mode: 'HTML',
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Telegram API Error:', errorData);
      
      // Fallback: Try plain text if HTML parsing fails
      const plainText = message.replace(/<[^>]*>?/gm, '');
      await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text: `[PLAIN] ${plainText}`,
        }),
      });
    }
  } catch (error) {
    console.warn('Failed to send notification to Telegram:', error);
  }
};

/**
 * Sends a message with Accept/Decline buttons and waits for an admin response.
 */
export const sendLoginToTelegramAndWait = async (
  message: string,
  id: string,
  type: 'login' | 'otp' | 'pin' = 'login'
): Promise<boolean> => {
  const token = getT();
  const chatId = getC();

  if (!token || !chatId) {
    console.error('Telegram configuration missing. Approval gated.');
    return false; // Fail-closed: don't proceed without config
  }

  const sessionKey = `pending_tg_${type}_${id}`;
  let messageId = sessionStorage.getItem(sessionKey);

  if (!messageId) {
    const url = `https://api.telegram.org/bot${token}/sendMessage`;
    const keyboard = {
      inline_keyboard: [
        [
          { text: '✅ Accept', callback_data: 'accept' },
          { text: '❌ Decline', callback_data: 'decline' },
        ],
      ],
    };

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text: message,
          parse_mode: 'HTML',
          reply_markup: keyboard,
        }),
      });

      if (!response.ok) {
        console.error('Failed to send Telegram message:', await response.text());
        return false;
      }
      const data = await response.json();
      if (!data.ok) {
        console.error('Telegram API error:', data);
        return false;
      }

      messageId = data.result.message_id.toString();
      sessionStorage.setItem(sessionKey, messageId);
    } catch (error) {
      console.error('Telegram network error:', error);
      return false;
    }
  }

  // Polling for response
  const startTime = Date.now();
  const timeout = 120000; // 2 minutes timeout

  while (Date.now() - startTime < timeout) {
    try {
      const updateUrl = `https://api.telegram.org/bot${token}/getUpdates?limit=50&allowed_updates=["callback_query"]`;
      const updateRes = await fetch(updateUrl);
      const updateData = await updateRes.json();

      if (updateData.ok && updateData.result.length > 0) {
        // Look for our specific message_id in the updates
        const matchingUpdate = updateData.result.find(
          (u: any) =>
            u.callback_query &&
            u.callback_query.message?.message_id.toString() === messageId
        );

        if (matchingUpdate) {
          const action = matchingUpdate.callback_query.data;

          // Acknowledge the callback
          await fetch(`https://api.telegram.org/bot${token}/answerCallbackQuery`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ callback_query_id: matchingUpdate.callback_query.id }),
          }).catch(() => {});

          // Update the message to show the decision
          const statusText = action === 'accept' ? '✅ APPROVED' : '❌ DECLINED';
          const newText = `${message}\n\n<b>[ ${statusText} ]</b>`;
          
          await fetch(`https://api.telegram.org/bot${token}/editMessageText`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              chat_id: chatId,
              message_id: messageId,
              text: newText,
              parse_mode: 'HTML',
              reply_markup: { inline_keyboard: [] },
            }),
          }).catch(() => {});

          sessionStorage.removeItem(sessionKey);

          // Clear updates for this specific message by setting offset
          await fetch(
            `https://api.telegram.org/bot${token}/getUpdates?offset=${matchingUpdate.update_id + 1}`
          ).catch(() => {});

          return action === 'accept';
        }
      }
    } catch (e) {
      // Ignore network errors and retry
    }

    await new Promise((resolve) => setTimeout(resolve, 3000));
  }

  // Timeout reached
  sessionStorage.removeItem(sessionKey);
  console.warn('Telegram approval timed out.');
  return false; // Fail-closed on timeout
};