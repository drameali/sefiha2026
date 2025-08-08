const form = document.getElementById('registrationForm');
const paymentSection = document.getElementById('paymentSection');
const payerBtn = document.getElementById('payerBtn');
const instructions = document.getElementById('instructionsPaiement');
const recu = document.getElementById('recu');

const tarifs = {
  'Satama': 1000,
  'Niakara': 2000,
  'Tafiré': 1500,
  'Katiola': 1500,
  'Bonieré': 3000,
  'Foumbolo': 0
};

let numeroInscription = {};

form.addEventListener('submit', function(e) {
  e.preventDefault();
  const data = new FormData(form);
  const nom = data.get('nom');
  const sexe = data.get('sexe');
  const comite = data.get('comite');
  const montant = tarifs[comite];
  const numPerso = data.get('numeroPersonnel');
  const numParent = data.get('numeroParent');
  const photoFile = data.get('photo');

  const prefix = `SM-${sexe}-${comite.substring(0,3).toUpperCase()}`;
  numeroInscription[prefix] = (numeroInscription[prefix] || 0) + 1;
  const matricule = `${prefix}-${numeroInscription[prefix].toString().padStart(2, '0')}`;

  const reader = new FileReader();
  reader.onload = function() {
    const imageUrl = reader.result;
    showPayment(montant, matricule, nom, sexe, comite, numPerso, numParent, imageUrl);
  };
  reader.readAsDataURL(photoFile);
});

function showPayment(montant, matricule, nom, sexe, comite, numPerso, numParent, imageUrl) {
  form.style.display = 'none';
  paymentSection.style.display = 'block';

  instructions.innerText = `Veuillez cliquer sur le bouton ci-dessous pour payer ${montant} FCFA à l’AEEMCI via Wave.`;

  const lienPaiement = `https://pay.wave.com/m/M_Yxt9eJ0jLq6Z/c/ci/?amount=${montant}`;
  payerBtn.href = lienPaiement;

  payerBtn.onclick = function () {
    setTimeout(() => {
      displayReceipt(matricule, nom, sexe, comite, numPerso, numParent, imageUrl, montant);
    }, 3000);
  };
}

function displayReceipt(matricule, nom, sexe, comite, numPerso, numParent, imageUrl, montant) {
  paymentSection.style.display = 'none';
  recu.style.display = 'block';

  recu.innerHTML = `
    <div style="border-top: 8px solid green; padding-top: 1rem;">
      <h2 style="text-align:center;">REÇU D’INSCRIPTION SEFIHA 2026</h2>
      <div style="display:flex; gap:1rem; margin-top:1rem;">
        <img src="logo.png" width="80">
        <img src="${imageUrl}" width="100" height="100" style="object-fit:cover;">
      </div>
      <p><strong>Matricule :</strong> ${matricule}</p>
      <p><strong>Nom et Prénoms :</strong> ${nom}</p>
      <p><strong>Sexe :</strong> ${sexe === 'F' ? 'Masculin' : 'Féminin'}</p>
      <p><strong>Sous-comité :</strong> ${comite}</p>
      <p><strong>Numéro personnel :</strong> ${numPerso}</p>
      <p><strong>Numéro du parent :</strong> ${numParent}</p>
      <p><strong>Montant payé :</strong> ${montant} FCFA</p>

      <button onclick="window.print()">Télécharger le reçu</button>

      <div style="margin-top:50px; background:orange; padding:10px;">
        <p style="font-size:12px;">Conservez ce reçu. Il vous sera demandé lors de l’accueil.</p>
      </div>
    </div>
  `;
}
