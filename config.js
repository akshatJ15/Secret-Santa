// =============================================================
//  Secret Santa settings. This is the only file you need to edit.
//  See SETUP.md for where to find each value.
// =============================================================
window.SANTA_CONFIG = {

  // 1) Firebase (required to go live).
  //    Leave as-is to try the site in demo mode on one computer.
  firebase: {
    apiKey: "PASTE_API_KEY",
    authDomain: "PASTE_PROJECT.firebaseapp.com",
    projectId: "PASTE_PROJECT_ID",
    storageBucket: "PASTE_PROJECT.appspot.com",
    messagingSenderId: "PASTE_SENDER_ID",
    appId: "PASTE_APP_ID"
  },

  // 2) EmailJS (optional). Fill this in and invites are emailed
  //    automatically, so even you never see anyone's code.
  //    Leave as-is and you send each invite from your own email app.
  emailjs: {
    publicKey: "PASTE_PUBLIC_KEY",
    serviceId: "PASTE_SERVICE_ID",
    templateId: "PASTE_TEMPLATE_ID"
  }
};
