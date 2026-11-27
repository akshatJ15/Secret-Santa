// =============================================================
//  Secret Santa settings. This is the only file you need to edit.
//  See SETUP.md for where to find each value.
// =============================================================
window.SANTA_CONFIG = {

  // 1) Firebase (required to go live).
  //    Leave as-is to try the site in demo mode on one computer.
  firebase: {
    apiKey: "AIzaSyAjZ_RbrY-LEvHaAdwml3HDcy7v0SRZlH8",
    authDomain: "secret-santa-f669a.firebaseapp.com",
    projectId: "secret-santa-f669a",
    storageBucket: "secret-santa-f669a.firebasestorage.app",
    messagingSenderId: "528207666443",
    appId: "1:528207666443:web:6721e94a40fa0eabce560e"
  },

  // 2) EmailJS (optional). Fill this in and invites are emailed
  //    automatically, so even you never see anyone's code.
  //    Leave as-is and you send each invite from your own email app.
  emailjs: {
    publicKey: "QLOND3WGKGrfqJStO",
    serviceId: "service_pj6oty9",
    templateId: "template_g142dmj"
  }
};
