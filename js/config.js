/* =====================================================================
   CONFIGURAÇÃO DO SITE
   - FIREBASE: onde ficam os dados (perguntas, quizzes, resultados…).
     Este bloco não é secreto: a proteção está nas regras do Firestore.
   - DONO: e-mail do professor responsável. Tem sempre acesso total e é o
     único que pode dar ou tirar acesso a outras pessoas (ex.: coordenadora).
     Tem de ser igual ao e-mail escrito nas regras do Firestore.
   ===================================================================== */
window.GEO_CONFIG = {
  firebase: {
    apiKey: 'AIzaSyBL-aljdhgnxDKyvOFQ-rc9YdijKyR0sG8',
    authDomain: 'geo-arruda.firebaseapp.com',
    projectId: 'geo-arruda',
    storageBucket: 'geo-arruda.firebasestorage.app',
    messagingSenderId: '327928060503',
    appId: '1:327928060503:web:eaa6b45d146131200be112'
  },
  dono: 'nunoguerracapelas@gmail.com'
};
