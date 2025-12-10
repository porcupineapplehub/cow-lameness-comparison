const TRANSLATIONS = {
    en: {
        // General
        title: "Cow Lameness Training",
        unit1: "Unit 1",
        reset: "Reset",
        resetConfirm: "Reset all progress?",
        
        // Main Page
        heroTitle: "Master Cow Lameness Detection",
        heroSubtitle: "Train your eye with our interactive comparison levels. Identify lameness patterns and improve your accuracy step by step.",
        startBtn: "Start Training",
        uploadLink: "Upload my cow videos",
        
        // Dashboard
        dashboardTitle: "Dashboard",
        tabUpload: "Upload Video",
        tabAccount: "My Account",
        tabResults: "View My Results",
        uploadHeader: "Upload Cow Video",
        uploadDesc: "Upload a video of a walking cow for analysis.",
        clickToUpload: "Click to upload or drag and drop",
        
        // Game Page
        backToLevels: "← Back to Levels",
        gameTitle: "Which cow is more lame, and by how much?",
        gameSubtitle: "Compare pairs of cows and rate their lameness differences",
        submitBtn: "Submit All Ratings",
        
        // Options
        leftExtreme: "Left extremely more lame",
        leftMuch: "Left much more lame",
        leftSlight: "Left slightly more lame",
        same: "About the same",
        rightSlight: "Right slightly more lame",
        rightMuch: "Right much more lame",
        rightExtreme: "Right extremely more lame",
        
        // Mobile Options
        cowA: "🔵 Cow A",
        cowB: "🟠 Cow B",
        cowAMore: "🔵 Cow A more lame",
        cowBMore: "🟠 Cow B more lame",
        
        // Results
        analyzing: "Analyzing Results...",
        levelComplete: "Level Complete!",
        levelFailed: "Level Failed",
        perfectMsg: "Perfect! You have an eagle eye!",
        greatMsg: "Great job! You're getting better.",
        goodMsg: "Good effort! Keep training.",
        failMsg: "Don't worry, identifying lameness takes practice.",
        tryAgain: "Try Again",
        continueMap: "Continue to Map",
        nextLevel: "Continue to Next Level",
        successMsg: "Thank you! All comparisons have been submitted successfully."
    },
    fr: {
        // General
        title: "Formation Boiterie Vache",
        unit1: "Unité 1",
        reset: "Réinitialiser",
        resetConfirm: "Réinitialiser tous les progrès ?",
        
        // Main Page
        heroTitle: "Maîtrisez la détection de boiterie",
        heroSubtitle: "Entraînez votre œil avec nos niveaux de comparaison interactifs. Identifiez les modèles de boiterie et améliorez votre précision étape par étape.",
        startBtn: "Commencer la formation",
        uploadLink: "Télécharger mes vidéos de vaches",
        
        // Dashboard
        dashboardTitle: "Tableau de bord",
        tabUpload: "Télécharger vidéo",
        tabAccount: "Mon compte",
        tabResults: "Voir mes résultats",
        uploadHeader: "Télécharger une vidéo de vache",
        uploadDesc: "Téléchargez une vidéo d'une vache qui marche pour analyse.",
        clickToUpload: "Cliquez pour télécharger ou glisser-déposer",
        
        // Game Page
        backToLevels: "← Retour aux niveaux",
        gameTitle: "Quelle vache est la plus boiteuse, et de combien ?",
        gameSubtitle: "Comparez les paires de vaches et évaluez leurs différences de boiterie",
        submitBtn: "Soumettre toutes les notes",
        
        // Options
        leftExtreme: "Gauche extrêmement plus boiteuse",
        leftMuch: "Gauche beaucoup plus boiteuse",
        leftSlight: "Gauche légèrement plus boiteuse",
        same: "À peu près pareil",
        rightSlight: "Droite légèrement plus boiteuse",
        rightMuch: "Droite beaucoup plus boiteuse",
        rightExtreme: "Droite extrêmement plus boiteuse",
        
        // Mobile Options
        cowA: "🔵 Vache A",
        cowB: "🟠 Vache B",
        cowAMore: "🔵 Vache A +boiteuse",
        cowBMore: "🟠 Vache B +boiteuse",
        
        // Results
        analyzing: "Analyse des résultats...",
        levelComplete: "Niveau terminé !",
        levelFailed: "Niveau échoué",
        perfectMsg: "Parfait ! Vous avez un œil de lynx !",
        greatMsg: "Beau travail ! Vous vous améliorez.",
        goodMsg: "Bel effort ! Continuez à vous entraîner.",
        failMsg: "Ne vous inquiétez pas, identifier la boiterie demande de la pratique.",
        tryAgain: "Réessayer",
        continueMap: "Continuer vers la carte",
        nextLevel: "Passer au niveau suivant",
        successMsg: "Merci ! Toutes les comparaisons ont été soumises avec succès."
    }
};

function applyLanguage(lang) {
    localStorage.setItem('cowGame_lang', lang);
    
    const t = TRANSLATIONS[lang];
    if (!t) return;
    
    // Update elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key]) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = t[key];
            } else {
                el.textContent = t[key];
            }
        }
    });

    // Update specific elements if they exist (like mobile labels which use CSS content or attributes)
    // Note: CSS content replacement via JS is tricky, easier to use data attributes that CSS uses
    
    // We will handle dynamic JS text updates (like alerts/confirms) where they are called
    
    // Update Lang Button Text
    const langBtn = document.querySelector('.lang-btn');
    if (langBtn) langBtn.textContent = lang === 'en' ? 'FR' : 'EN';
}

function toggleLanguage() {
    const current = localStorage.getItem('cowGame_lang') || 'en';
    const next = current === 'en' ? 'fr' : 'en';
    applyLanguage(next);
    // Reload to ensure all JS strings update correctly
    window.location.reload();
}

function getTranslation(key) {
    const lang = localStorage.getItem('cowGame_lang') || 'en';
    return TRANSLATIONS[lang][key] || key;
}

