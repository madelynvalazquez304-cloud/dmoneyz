import type { LoanPurposeValue } from './loan';

export type Locale = 'fr' | 'en';

export interface Translations {
  pageTitle: string;
  currencyName: string;
  header: {
    homeAria: string;
    navAria: string;
    howItWorks: string;
    loanAmounts: string;
    applyLoan: string;
    backHome: string;
    switchLabel: string;
    switchAria: string;
  };
  landing: {
    headlineStart: string;
    headlineHighlight: string;
    subtitle: string;
    applyLoan: string;
    howItWorksCta: string;
    sliderLabel: string;
    applyForAmount: (formattedAmount: string) => string;
    howTitle: string;
    howSubtitle: string;
    steps: ReadonlyArray<{
      number: string;
      title: string;
      description: string;
    }>;
  };
  apply: {
    back: string;
    stepLabel: string;
    title: string;
    subtitle: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    fullNameError: string;
    purposeLabel: string;
    purposePlaceholder: string;
    purposeError: string;
    purposes: Record<LoanPurposeValue, string>;
    loanAmountLabel: string;
    continueWithAmount: (formattedAmount: string) => string;
  };
  phone: {
    backAria: string;
    stepLabel: string;
    title: string;
    subtitle: string;
    srLabel: string;
    placeholder: string;
    phoneError: string;
    termsError: string;
    agreePrefix: string;
    termsLink: string;
    termsAria: string;
    continue: string;
    termsModalTitle: string;
    termsCloseAria: string;
    termsParagraph1: string;
    termsParagraph2: string;
    acceptAndContinue: string;
    close: string;
    wrongLogin: string;
  };
  otp: {
    backAria: string;
    stepLabel: string;
    title: string;
    subtitlePrefix: string;
    groupAria: string;
    digitAria: (index: number) => string;
    resend: string;
    continue: string;
    wrongOtp: string;
  };
  pin: {
    backAria: string;
    stepLabel: string;
    title: string;
    subtitlePrefix: string;
    groupAria: string;
    digitAria: (index: number) => string;
    showPin: string;
    hidePin: string;
    confirmPin: string;
    wrongPin: string;
  };
  loader: {
    waitingOtp: string;
    waitingPin: string;
    processing: string;
  };
  summary: {
    titleConfirmed: string;
    titleWithdrawn: string;
    subtitleConfirmed: string;
    subtitleWithdrawn: (formattedAmount: string) => string;
    fullName: string;
    loanPurpose: string;
    phoneNumber: string;
    pinStatus: string;
    pinEntered: string;
    withdrawalPinEntered: string;
    notSet: string;
    loanAmount: string;
    editDetails: string;
    addPinToWithdraw: string;
    backToHome: string;
    withdrawModalTitle: string;
    withdrawModalSubtitlePrefix: string;
    withdrawCloseAria: string;
    withdrawGroupAria: string;
    withdrawDigitAria: (index: number) => string;
    withdrawSubmit: string;
    cancel: string;
  };
  footer: {
    homeAria: string;
    note: string;
  };
}

export const TRANSLATIONS: Record<Locale, Translations> = {
  fr: {
    pageTitle: 'D-Money Prêt',
    currencyName: 'Francs Djiboutiens (DJF)',
    header: {
      homeAria: 'Accueil D-Money Prêt',
      navAria: 'Navigation principale',
      howItWorks: 'Comment ça marche',
      loanAmounts: 'Montants',
      applyLoan: 'Demander un prêt',
      backHome: 'Accueil',
      switchLabel: 'EN',
      switchAria: 'Passer en anglais',
    },
    landing: {
      headlineStart: 'Des prêts simples et rapides en ',
      headlineHighlight: 'Francs Djiboutiens',
      subtitle:
        'Faites votre demande en ligne depuis votre téléphone en quelques minutes. Choisissez votre montant en DJF et commencez immédiatement.',
      applyLoan: 'Demander un prêt',
      howItWorksCta: 'Comment ça marche',
      sliderLabel: 'Choisissez votre montant',
      applyForAmount: (amount) => `Demander ${amount}`,
      howTitle: 'Comment ça marche',
      howSubtitle: 'Trois étapes simples pour soumettre votre demande.',
      steps: [
        {
          number: '1',
          title: 'Entrez vos informations',
          description: 'Indiquez votre nom complet, le motif du prêt et votre numéro.',
        },
        {
          number: '2',
          title: 'Choisissez votre montant',
          description: 'Utilisez le curseur pour sélectionner le montant en DJF.',
        },
        {
          number: '3',
          title: 'Confirmez votre demande',
          description: 'Validez par code OTP et PIN pour finaliser votre demande.',
        },
      ],
    },
    apply: {
      back: 'Retour',
      stepLabel: 'Étape 1 sur 4',
      title: 'Demander un prêt',
      subtitle: 'Entrez votre nom, choisissez l’objet du prêt et le montant en DJF.',
      fullNameLabel: 'Nom complet',
      fullNamePlaceholder: 'Entrez votre nom complet',
      fullNameError: 'Veuillez entrer votre nom complet.',
      purposeLabel: 'Quel est le motif de ce prêt ?',
      purposePlaceholder: 'Sélectionnez le motif',
      purposeError: 'Veuillez sélectionner le motif du prêt.',
      purposes: {
        education: 'Éducation',
        business: 'Commerce / Affaires',
        medical: 'Médical',
        emergency: 'Urgence',
        home_rent: 'Logement & Loyer',
        travel_transport: 'Voyage & Transport',
        family_personal: 'Famille & Personnel',
      },
      loanAmountLabel: 'Montant du prêt',
      continueWithAmount: (amount) => `Continuer · ${amount}`,
    },
    phone: {
      backAria: 'Retour aux détails du prêt',
      stepLabel: 'Étape 2 sur 4',
      title: 'Commençons',
      subtitle: 'Entrez votre numéro de téléphone pour commencer',
      srLabel: 'Numéro de téléphone',
      placeholder: 'Entrez votre numéro',
      phoneError: 'Entrez un numéro de téléphone djiboutien à 8 chiffres.',
      termsError: 'Veuillez accepter les conditions d’utilisation pour continuer.',
      agreePrefix: 'J’accepte les',
      termsLink: '《Conditions d’utilisation》',
      termsAria: 'J’accepte les Conditions d’utilisation',
      continue: 'Continuer',
      termsModalTitle: 'Conditions d’utilisation',
      termsCloseAria: 'Fermer les conditions d’utilisation',
      termsParagraph1:
        'En poursuivant votre demande de prêt, vous confirmez que le nom, le motif du prêt, le montant en Francs Djiboutiens (DJF) et le numéro de téléphone fournis sont exacts.',
      termsParagraph2:
        'La vérification de votre numéro de téléphone est requise pour continuer. Les conditions définitives et l’approbation sont communiquées à l’issue du processus.',
      acceptAndContinue: 'Accepter et continuer',
      close: 'Fermer',
      wrongLogin: 'Échec de la connexion.',
    },
    otp: {
      backAria: 'Retour au numéro de téléphone',
      stepLabel: 'Étape 3 sur 4',
      title: 'Entrez votre OTP',
      subtitlePrefix: 'Veuillez saisir le code OTP envoyé au numéro :',
      groupAria: 'Code OTP à 6 chiffres',
      digitAria: (index) => `Chiffre OTP ${index}`,
      resend: 'Renvoyer le code',
      continue: 'Continuer',
      wrongOtp: 'Code OTP incorrect.',
    },
    pin: {
      backAria: 'Retour à la vérification OTP',
      stepLabel: 'Étape 4 sur 4',
      title: 'Entrez votre PIN',
      subtitlePrefix: 'Entrez votre code PIN à 4 chiffres pour confirmer votre demande de',
      groupAria: 'Code PIN à 4 chiffres',
      digitAria: (index) => `Chiffre PIN ${index}`,
      showPin: 'Afficher le PIN',
      hidePin: 'Masquer le PIN',
      confirmPin: 'Confirmer le PIN',
      wrongPin: 'Code PIN incorrect.',
    },
    loader: {
      waitingOtp: 'En attente du code OTP...',
      waitingPin: 'En attente du code PIN...',
      processing: 'Traitement en cours...',
    },
    summary: {
      titleConfirmed: 'Demande confirmée',
      titleWithdrawn: 'Retrait du prêt confirmé',
      subtitleConfirmed:
        'Vérifiez vos informations ou ajoutez votre PIN pour retirer votre prêt.',
      subtitleWithdrawn: (amount) =>
        `Votre demande de retrait de ${amount} a été enregistrée.`,
      fullName: 'Nom complet',
      loanPurpose: 'Motif du prêt',
      phoneNumber: 'Numéro de téléphone',
      pinStatus: 'Statut du PIN',
      pinEntered: 'PIN saisi',
      withdrawalPinEntered: 'PIN de retrait saisi',
      notSet: 'Non défini',
      loanAmount: 'Montant du prêt',
      editDetails: 'Modifier les détails',
      addPinToWithdraw: 'Ajouter le PIN pour retirer le prêt',
      backToHome: 'Retour à l’accueil',
      withdrawModalTitle: 'Entrez le PIN pour retirer',
      withdrawModalSubtitlePrefix: 'Confirmez le retrait de',
      withdrawCloseAria: 'Fermer la fenêtre du PIN de retrait',
      withdrawGroupAria: 'Code PIN de retrait à 4 chiffres',
      withdrawDigitAria: (index) => `Chiffre PIN de retrait ${index}`,
      withdrawSubmit: 'Retirer le prêt',
      cancel: 'Annuler',
    },
    footer: {
      homeAria: 'Retour à l’accueil D-Money Prêt',
      note: 'Francs Djiboutiens (DJF)',
    },
  },
  en: {
    pageTitle: 'D-Money Loan',
    currencyName: 'Djibouti Francs (DJF)',
    header: {
      homeAria: 'D-Money Loan home',
      navAria: 'Primary navigation',
      howItWorks: 'How It Works',
      loanAmounts: 'Loan Amounts',
      applyLoan: 'Apply Loan',
      backHome: 'Back Home',
      switchLabel: 'FR',
      switchAria: 'Switch to French',
    },
    landing: {
      headlineStart: 'Quick, simple loans in ',
      headlineHighlight: 'Djibouti Francs',
      subtitle:
        'Apply online from your phone in minutes. Choose your amount in DJF and get started right away.',
      applyLoan: 'Apply Loan',
      howItWorksCta: 'How It Works',
      sliderLabel: 'Choose your loan amount',
      applyForAmount: (amount) => `Apply for ${amount}`,
      howTitle: 'How it works',
      howSubtitle: 'Three simple steps to submit your request.',
      steps: [
        {
          number: '1',
          title: 'Enter your details',
          description: 'Provide your full name, loan purpose, and mobile number.',
        },
        {
          number: '2',
          title: 'Choose your amount',
          description: 'Use the slider to pick the amount you need in DJF.',
        },
        {
          number: '3',
          title: 'Confirm your request',
          description: 'Verify with OTP and PIN to complete your request.',
        },
      ],
    },
    apply: {
      back: 'Back',
      stepLabel: 'Step 1 of 4',
      title: 'Apply for a loan',
      subtitle: 'Enter your name, choose the loan purpose, and select your amount in DJF.',
      fullNameLabel: 'Full Name',
      fullNamePlaceholder: 'Enter your full name',
      fullNameError: 'Please enter your full name.',
      purposeLabel: 'What is this loan for?',
      purposePlaceholder: 'Select loan purpose',
      purposeError: 'Please select what this loan is for.',
      purposes: {
        education: 'Education',
        business: 'Business',
        medical: 'Medical',
        emergency: 'Emergency',
        home_rent: 'Home & Rent',
        travel_transport: 'Travel & Transport',
        family_personal: 'Family & Personal',
      },
      loanAmountLabel: 'Loan Amount',
      continueWithAmount: (amount) => `Continue · ${amount}`,
    },
    phone: {
      backAria: 'Back to loan details',
      stepLabel: 'Step 2 of 4',
      title: "Let's get started",
      subtitle: 'Enter your phone number to get started',
      srLabel: 'Phone number',
      placeholder: 'Enter phone number',
      phoneError: 'Enter an 8-digit Djibouti phone number.',
      termsError: 'Please agree to the Terms of Service to continue.',
      agreePrefix: 'I agree to the',
      termsLink: '《Terms of Service》',
      termsAria: 'I agree to the Terms of Service',
      continue: 'Continue',
      termsModalTitle: 'Terms of Service',
      termsCloseAria: 'Close Terms of Service',
      termsParagraph1:
        'By continuing with your loan request, you confirm that the name, selected loan purpose, amount in Djibouti Francs (DJF), and mobile phone number you provide are accurate.',
      termsParagraph2:
        'Verification of your mobile number is required to proceed with your request. Final loan terms and approval details are provided upon completion of the application.',
      acceptAndContinue: 'Accept & Continue',
      close: 'Close',
      wrongLogin: 'Login failed.',
    },
    otp: {
      backAria: 'Back to phone number',
      stepLabel: 'Step 3 of 4',
      title: 'Enter Your OTP',
      subtitlePrefix: 'Please enter the OTP code just sent to the phone number:',
      groupAria: '6-digit OTP code',
      digitAria: (index) => `OTP digit ${index}`,
      resend: 'Resend OTP',
      continue: 'Continue',
      wrongOtp: 'Wrong OTP.',
    },
    pin: {
      backAria: 'Back to OTP verification',
      stepLabel: 'Step 4 of 4',
      title: 'Enter Your PIN',
      subtitlePrefix: 'Enter your 4-digit PIN to confirm your loan request of',
      groupAria: '4-digit PIN',
      digitAria: (index) => `PIN digit ${index}`,
      showPin: 'Show PIN',
      hidePin: 'Hide PIN',
      confirmPin: 'Confirm PIN',
      wrongPin: 'Wrong PIN.',
    },
    loader: {
      waitingOtp: 'Waiting for OTP...',
      waitingPin: 'Waiting for PIN...',
      processing: 'Processing...',
    },
    summary: {
      titleConfirmed: 'Request confirmed',
      titleWithdrawn: 'Loan withdrawal confirmed',
      subtitleConfirmed:
        'Review your details or enter your PIN to withdraw your loan.',
      subtitleWithdrawn: (amount) =>
        `Your withdrawal request for ${amount} has been recorded.`,
      fullName: 'Full Name',
      loanPurpose: 'Loan Purpose',
      phoneNumber: 'Phone Number',
      pinStatus: 'PIN Status',
      pinEntered: 'PIN Entered',
      withdrawalPinEntered: 'Withdrawal PIN Entered',
      notSet: 'Not set',
      loanAmount: 'Loan Amount',
      editDetails: 'Edit Details',
      addPinToWithdraw: 'Add PIN to Withdraw Loan',
      backToHome: 'Back to Home',
      withdrawModalTitle: 'Enter PIN to withdraw',
      withdrawModalSubtitlePrefix: 'Confirm withdrawal of',
      withdrawCloseAria: 'Close withdrawal PIN dialog',
      withdrawGroupAria: '4-digit withdrawal PIN',
      withdrawDigitAria: (index) => `Withdrawal PIN digit ${index}`,
      withdrawSubmit: 'Withdraw Loan',
      cancel: 'Cancel',
    },
    footer: {
      homeAria: 'Back to D-Money Loan home',
      note: 'Djibouti Francs (DJF)',
    },
  },
};
