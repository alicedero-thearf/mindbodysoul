// Réglages de la version hébergée. Ces deux valeurs sont publiques par nature :
// la protection des données vient de la sécurité par ligne dans Supabase.
// Tant qu'elles sont vides, l'app fonctionne sans compte, sur l'appareil seulement.
window.MBS_CONFIG = {
  url: "https://dvanbinahnrqeyjktgas.supabase.co",           // Project URL, par exemple https://abcdefgh.supabase.co
  key: "sb_publishable_S6HjBQQyF7fMpCyJZpXyVA_VE7hoaRm",           // Publishable key (sb_publishable_...) ou ancienne clé "anon"
  inscriptions: false, // false : seules les adresses déjà invitées peuvent se connecter
  ia: true            // true : dialogue et lecture personnalisée, via la fonction serveur mbs-ia (voir README)
};
