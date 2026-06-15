// Tab Logic
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Remove active class from all
    tabBtns.forEach(b => b.classList.remove('active'));
    tabContents.forEach(c => c.classList.remove('active'));
    
    // Add active class to clicked
    btn.classList.add('active');
    
    // Check if browser supports View Transitions
    if (!document.startViewTransition) {
      document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
      return;
    }
    
    // Use View Transitions for smooth tab switching
    document.startViewTransition(() => {
      document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
    });
  });
});

// Counter Animation Logic
const counters = document.querySelectorAll('.count');
const speed = 200; // lower is faster

const animateCounters = (counter) => {
  const target = +counter.getAttribute('data-target');
  const count = +counter.innerText.replace(/[^0-9.]/g, ''); // Extract number
  const suffix = counter.getAttribute('data-suffix') || '';
  
  // Calculate increment
  const inc = target / speed;
  
  if (count < target) {
    const nextVal = Math.ceil(count + inc);
    counter.innerText = nextVal + suffix;
    setTimeout(() => animateCounters(counter), 10);
  } else {
    counter.innerText = target + suffix;
  }
};

// Intersection Observer for Fallback Reveals & Counters
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Add active class for reveal fallback (if animation-timeline is not supported)
      entry.target.classList.add('active');
      
      // Trigger counters if it's the entreprise section
      if (entry.target.id === 'entreprise') {
        counters.forEach(counter => {
          animateCounters(counter);
        });
      }
    }
  });
}, observerOptions);

document.querySelectorAll('.reveal').forEach(section => {
  observer.observe(section);
});

// --- Slide Over Panel Logic & Content ---
const panelData = {
  'entreprise': {
    title: 'Notre entreprise : Histoire et Écosystème',
    content: `
      <p class="panel-text">Filiale à 100% du groupe BNP Paribas, nous sommes acteur majeur du financement aux particuliers en Europe. Présent dans 21 pays avec plus de 23 millions de clients et 16 500 collaborateurs.</p>
      
      <h3>Notre Histoire</h3>
      <div class="timeline">
        <div class="timeline-item"><div class="timeline-year">1951</div><p>Création de Cetelem</p></div>
        <div class="timeline-item"><div class="timeline-year">1953</div><p>Création de l'UBC</p></div>
        <div class="timeline-item"><div class="timeline-year">1988</div><p>Expansion à l'international</p></div>
        <div class="timeline-item"><div class="timeline-year">2000</div><p>Création de la mascotte</p></div>
        <div class="timeline-item"><div class="timeline-year">2004</div><p>Création de BNP Paribas Personal Finance</p></div>
        <div class="timeline-item"><div class="timeline-year">2008</div><p>Acquisition à 100% du groupe Laser - Lancement</p></div>
        <div class="timeline-item"><div class="timeline-year">2015 - 2025</div><p>Incarner notre engagement pour une consommation responsable et durable</p></div>
      </div>

      <h3>Notre portefeuille de marques</h3>
      <div class="panel-grid">
        <div class="panel-card"><h4>Cetelem</h4><p>Plus responsables, ensemble</p></div>
        <div class="panel-card"><h4>Consors Finanz</h4><p>BNP Paribas</p></div>
        <div class="panel-card"><h4>Express Bank</h4><p>BNP Paribas Group</p></div>
        <div class="panel-card"><h4>Sygma</h4><p>BNP Paribas Personal Finance</p></div>
        <div class="panel-card"><h4>Findomestic</h4><p>Gruppo BNP Paribas</p></div>
        <div class="panel-card"><h4>AlphaCredit</h4><p>BNP Paribas Group</p></div>
        <div class="panel-card"><h4>Crédit Moderne</h4></div>
        <div class="panel-card"><h4>Creation</h4></div>
        <div class="panel-card"><h4>RCS</h4></div>
        <div class="panel-card"><h4>Hello bank!</h4><p>by Cetelem</p></div>
        <div class="panel-card"><h4>SevenDay Bank</h4></div>
      </div>

      <h3 class="mt-4">Un business model diversifié au sein du Groupe</h3>
      <p class="panel-text">Commercial, Personal Banking & Services (BCEF, BNL, Arval, Nickel, Leasing Solutions, Personal Finance), Investment & Protection Services (Cardif, Asset Management), Corporate & Institutional Banking.</p>
    `
  },
  'chiffres': {
    title: 'Résultats financiers 2024 détaillés',
    content: `
      <div class="panel-grid">
        <div class="panel-card">
          <h4>Produit net bancaire</h4>
          <p class="panel-text"><strong>5 075 M€</strong> (-1,7% vs 2023 | +0,8% à PCC)</p>
          <p>Croissance liée aux volumes de Stellantis Bank et du B2C en Italie.</p>
        </div>
        <div class="panel-card">
          <h4>Frais de gestion</h4>
          <p class="panel-text"><strong>-2 779 M€</strong> (-1,7% vs 2023 | +0,8% à PCC)</p>
          <p>Bonne maîtrise des coûts dans un contexte difficile.</p>
        </div>
        <div class="panel-card">
          <h4>Coût du risque</h4>
          <p class="panel-text"><strong>-1 573 M€</strong> (-1,7% vs 2023 | +0,8% à PCC)</p>
          <p>L'ensemble des équipes Corporate et Pays a été mobilisé dès le mois de janvier 2024.</p>
        </div>
        <div class="panel-card">
          <h4>Résultat net avant impôt</h4>
          <p class="panel-text"><strong>822 M€</strong> (-1,7% vs 2023 | +0,8% à PCC)</p>
          <p>La baisse graduelle du coût de refinancement a été un facteur d'amélioration des Résultats 2024.</p>
        </div>
      </div>
    `
  },
  'activites-partenaires': {
    title: 'Solutions pour nos Partenaires',
    content: `
      <p class="panel-text">Dans les 21 pays dans lesquels nous travaillons, nous sommes partenaires des grandes enseignes de la distribution, du e-commerce de l'équipement de la maison, de l'équipement de la personne et des loisirs ainsi que des grands acteurs de la mobilité, constructeurs et concessionnaires automobile notamment, ainsi que de la banque-assurance.</p>
      
      <h3>Pourquoi devenir partenaire ?</h3>
      <p class="panel-text">Nous vous accompagnons pour développer votre chiffre d'affaires et votre marge, ainsi qu'à fidéliser vos clients. Nous mettons à disposition une gamme complète de solutions de financement.</p>
      
      <div class="panel-grid">
        <div class="panel-card"><h4>Mobilité</h4><p>Auto, Moto, Véhicules électriques.</p></div>
        <div class="panel-card"><h4>Retail</h4><p>Equipement de la maison, high-tech.</p></div>
        <div class="panel-card"><h4>Partenariats Bancaires</h4><p>Solutions de crédit en marque blanche.</p></div>
        <div class="panel-card"><h4>Transition Énergétique</h4><p>Financement de travaux de rénovation et d'équipements écologiques.</p></div>
      </div>
      
      <h3 class="mt-4">Modèles de co-construction</h3>
      <ul class="panel-text" style="padding-left: 20px;">
        <li>Développement en nom propre</li>
        <li>Développement en marque blanche</li>
        <li>Acquisition d'activité existante</li>
        <li>Partenariat bancaire</li>
      </ul>
    `
  },
  'activites-particuliers': {
    title: 'Gamme complète pour les Particuliers',
    content: `
      <p class="panel-text">Dans 21 pays, nous proposons une gamme complète de produits de crédit, d'épargne et d'assurance, clairs et transparents. Leader européen du crédit sur Internet, nos solutions sont accessibles sur mobile, en magasin, en concession ou via nos centres de relation client.</p>
      
      <h3>Notre Gamme de Produits</h3>
      <div class="panel-grid">
        <div class="panel-card"><h4>Crédits</h4><p>Crédit renouvelable, prêt personnel (véhicule, travaux, voyage), regroupement de crédits.</p></div>
        <div class="panel-card"><h4>Paiements</h4><p>Paiement fractionné, paiement comptant, solutions de paiement.</p></div>
        <div class="panel-card"><h4>Locations</h4><p>Location avec Option d'Achat (LOA), Location Longue Durée (LLD).</p></div>
        <div class="panel-card"><h4>Assurances</h4><p>Assurance emprunteurs, assurance véhicule, assurance décès, assistance.</p></div>
      </div>

      <h3 class="mt-4">Nos Axes de Développement</h3>
      <div class="panel-grid">
        <div class="panel-card"><h4>Transition énergétique de l'habitat</h4></div>
        <div class="panel-card"><h4>Mobilité durable</h4></div>
        <div class="panel-card"><h4>Inclusion financière</h4></div>
        <div class="panel-card"><h4>Économie circulaire</h4></div>
      </div>
    `
  },
  'gouvernance': {
    title: 'Notre Gouvernance',
    content: `
      <p class="panel-text">Le Conseil d'Administration de BNP Paribas Personal Finance assure ses orientations stratégiques et veille à leur mise en œuvre par la Direction Générale. Le Comité Exécutif est composé de 4 membres de la Direction Générale et de 20 membres responsables de métiers.</p>
      
      <h3>Conseil d'Administration</h3>
      <div class="panel-grid">
        <div class="panel-card"><h4>Thierry Laborde</h4><p>Administrateur & Président du Conseil d'Administration</p></div>
        <div class="panel-card"><h4>Charlotte Dennery</h4><p>Administratrice & Directrice Générale</p></div>
        <div class="panel-card"><h4>Francine Calvet</h4><p>Administratrice, Responsable R.H des Cadres Dirigeants</p></div>
        <div class="panel-card"><h4>Sylvie David-Chino</h4><p>Administratrice, Head Regulatory Compliance Group</p></div>
        <div class="panel-card"><h4>Charlotte Chevalier</h4><p>Administratrice, Directrice EMEA, Membre ComEx Cardif</p></div>
      </div>

      <h3 class="mt-4">Direction Générale (Comité Exécutif)</h3>
      <div class="panel-grid">
        <div class="panel-card"><h4>Charlotte Dennery</h4><p>Direction Générale</p></div>
        <div class="panel-card"><h4>Gilles Zeitoun</h4><p>DGD - Supervision pays</p></div>
        <div class="panel-card"><h4>Vincent Sussfeld</h4><p>DGD - Lignes de Métiers Int.</p></div>
        <div class="panel-card"><h4>Gilles de Wailly</h4><p>DGA - Lignes de Services Int.</p></div>
      </div>
    `
  },
  'engagements': {
    title: 'Nos Engagements & Développement Durable',
    content: `
      <h3 class="mt-4">L'Observatoire Cetelem</h3>
      <p class="panel-text">Observer, éclairer et décrypter l'évolution des modes de consommation en France et à l'international. Structure créée en 1985 et dirigée par Flavien Neuvy.</p>
      <div class="panel-grid">
        <div class="panel-card"><h4>Les Observatoires</h4><p>Automobile (17 pays) et Consommation (17 pays).</p></div>
        <div class="panel-card"><h4>Le Baromètre 2024</h4><p>Analyse la perception et la réaction des européens face à l'inflation.</p></div>
      </div>

      <h3 class="mt-4">Podcast On The Way</h3>
      <p class="panel-text">Nous donnons la parole à ceux qui agissent jour après jour pour construire une consommation plus durable (entrepreneurs, chercheurs). Disponible sur Apple Podcast, Deezer, Spotify.</p>

      <h3 class="mt-4">Programme #1MillionHours2Help</h3>
      <p class="panel-text">Objectif : permettre aux collaborateurs de contribuer sur leur temps de travail à l'effort des associations pour un monde plus inclusif et écologique. 1 million d'heures de volontariat dans le monde.</p>
      <div class="panel-grid">
        <div class="panel-card"><h4>Inclusion numérique</h4></div>
        <div class="panel-card"><h4>Éducation financière</h4><p>Ateliers "Budget responsable"</p></div>
        <div class="panel-card"><h4>Les jeunes</h4></div>
        <div class="panel-card"><h4>Protection de l'environnement</h4></div>
      </div>
    `
  }
};

const slidePanel = document.getElementById('slide-panel');
const panelBody = document.getElementById('panel-body');
const closePanelBtn = document.getElementById('close-panel');
const backdrop = document.querySelector('.slide-panel-backdrop');

function openPanel(sectionId) {
  const data = panelData[sectionId];
  if (data) {
    panelBody.innerHTML = `<h2 class="panel-title">${data.title}</h2>${data.content}`;
    slidePanel.classList.add('open');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
  }
}

function closePanel() {
  slidePanel.classList.remove('open');
  document.body.style.overflow = '';
}

document.querySelectorAll('.open-panel-btn').forEach(btn => {
  btn.addEventListener('click', () => openPanel(btn.dataset.section));
});

closePanelBtn.addEventListener('click', closePanel);
backdrop.addEventListener('click', closePanel);

