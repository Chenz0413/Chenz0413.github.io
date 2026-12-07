// Project content adapted from the Resume/Web portfolio.
const industry = [
  { id: 'apple', title: '4D light-field microscopy', organization: 'Apple', role: 'Optical Engineering Intern', detailImage: 'assets/work/apple-website-photo.png', highlights: [['Tolerance analysis', 'Performed tolerance analysis through the MATLAB–Zemax API, defined custom merit functions, and established an alignment tolerance budget.'], ['Alignment & validation', 'Designed the alignment procedure, diagnosed mechanical errors, and completed optical alignment and validation within two weeks.'], ['System calibration', 'Calibrated radiometric response and spatial distortion.'], ['Measurement automation', 'Developed a Python GUI to control three linear stages and camera acquisition for automated HDR imaging.'], ['Signal processing', 'Developed light-field data stitching and quality analysis.']], imageAlt: 'Zhaowei Chen beneath the rainbow sculpture at Apple Park, from his existing personal website', date: 'May — Aug 2025', image: 'assets/work/apple.svg', brand: 'apple', description: 'As an Optical Engineering Intern at Apple, I developed an infrared light-field microscope for 4D optical measurement. I built a custom MATLAB–Zemax tolerance-analysis workflow to establish the alignment budget, translated it into a step-by-step alignment plan, and completed system bring-up in two weeks. I calibrated the system’s radiometric response and spatial distortion, and developed Python automation for motorized sample measurements with an operator interface. My work also covered light-field data stitching, signal processing, and measurement-quality assessment, connecting optical simulation with a calibrated experimental system and automated measurement workflows.' },
  { id: 'leia', title: 'Glasses-free 3D display metrology', organization: 'Leia', role: 'Display Optical Metrology Engineer', detailImage: 'assets/work/leia-website-image.jpg', imageAlt: 'Leia glasses-free 3D display layer illustration from the existing personal website', highlights: [['Production alignment', 'Designed a metrology tool for display-mount alignment in mass production.'], ['Moiré analysis', 'Quantified fringe spatial frequency and contrast using camera imaging and 2D Fourier analysis.'], ['Crosstalk & radiance', 'Characterized viewing-zone leakage and angular radiance using conoscopy.'], ['Image quality', 'Measured display MTF from edge patterns, accounting for the measurement camera’s response.'], ['Manufacturing feedback', 'Correlated microstructure fabrication deviations with optical performance alongside design and fabrication teams.']], date: 'Jun 2022 — Jul 2023', image: 'assets/work/leia.png', brand: 'leia', description: 'Established optical metrology and validation workflows for micro-imprinted glasses-free 3D display panels. I characterized moiré, crosstalk, image quality, and angular radiance, working with design and manufacturing teams to connect fabrication variation with optical performance.' },
  { id: 'transcelestial', title: 'Free-space laser communication optics', organization: 'Transcelestial', role: 'Optical Engineering Intern', detailImage: 'assets/work/transcelestial-website-image.png', imageAlt: 'Transcelestial free-space laser communication terminal, from the existing personal website', highlights: [['Beacon-system redesign', 'Redesigned beacon-camera optics in Zemax, predicting a 332% increase in optical throughput through simulation.'], ['Ball-tip fiber coupling', 'Investigated ball-tip fiber coupling in Zemax to evaluate coupling efficiency and laser-to-fiber alignment performance.']], date: 'Jun — Aug 2021', image: 'assets/work/transcelestial.png', brand: 'transcelestial', description: 'Redesigned beacon-camera optics in Zemax for free-space laser communication. I optimized optical efficiency and tolerances while accounting for manufacturing constraints and coordinating component requirements with suppliers.', outcome: 'The design predicted a 332% improvement in optical efficiency in simulation.' }
];
const research = [
  { id: 'ir-metasurface-metrology', title: 'Thermal metasurface phase metrology', organization: 'Corlens collaboration', role: 'Optical Science Consultant · Optical Researcher', detailImage: 'assets/work/metasurface-thermal.png', imageAlt: 'User-provided thermal image for line-scanning deflectometry of an 11 mm diameter metasurface', detailKind: 'metasurface', highlights: [['Project architecture', 'Defined the technical approach through background research and method simulation.'], ['Metasurface metrology', 'Developed a line-scanning deflectometry approach to measure an 11 mm diameter metasurface.'], ['Experimental development', 'Designed the experiment and led system bring-up.'], ['Project leadership & mentorship', 'Led the project and mentored a new Ph.D. student in deflectometry.']], date: 'Aug 2026 — Present', image: 'assets/work/metasurface-icon.png', partners: ['corlens'], description: 'As an Optical Science Consultant and Optical Researcher, I lead optical research with Corlens on line-scanning deflectometry for an 11 mm diameter metasurface. I defined the project architecture, conducted background research and method simulations, designed the experiment, and led system bring-up. I also mentor a new Ph.D. student in deflectometry.' },
  { id: 'c-scots', title: 'Calibrated single-camera deflectometry', organization: 'University of Arizona', role: 'Research Associate · Project Leader', detailKind: 'cscots', detailImage: 'assets/work/c-scots-setup.png', imageAlt: 'C-SCOTS experimental setup with screen, camera, deformable mirror, and Fizeau interferometer', highlights: [['Concept & project leadership', 'Conceived radiance-informed system calibration and led the C-SCOTS project.'], ['Calibration development', 'Developed model-based calibration code for camera and screen pose, point-spread functions, and screen radiometric response.'], ['Experimental design', 'Designed the experiment, calibrated with 36 reference measurements, and tested 144 additional measurements.'], ['Zygo validation', 'Benchmarked against a Zygo interferometer: 40.99 nm absolute accuracy, 3.37 nm relative accuracy, and 2.19 nm precision.']], publication: 'C-SCOTS: Computational calibration of single-camera deflectometry for high-accuracy absolute surface measurements', publicationStatus: 'Under peer review in Optics Express.', date: 'May 2026 — Present', image: 'assets/work/c-scots-icon.png', description: 'Developed a digital calibration and surface-reconstruction method for single-camera deflectometry. I calibrated camera spacing, pupil-to-surface distance, screen angular nonlinearity and gamma, and radiometric response using the model’s point-spread function. I benchmarked the setup against a Fizeau interferometer.', outcome: 'On a 17 mm deformable mirror: 40.99 nm absolute accuracy, 3.37 nm relative accuracy, and 2.19 nm precision.' },
  { id: 'temporal-modulation', title: 'Thermal-modulation signal processing', detailVideo: 'assets/work/thermal-modulation.mp4', videoPoster: 'assets/work/thermal-modulation-frame.jpg', videoLabel: 'Thermal-modulation surface phase and signal analysis from the existing personal website', detailKind: 'thermal-modulation', partners: ['nasa', 'steward'], organization: 'NASA collaboration', role: 'Research Associate', date: 'Jan 2026 — Present', image: 'assets/work/thermal-modulation-frame.jpg', highlights: [['Algorithm development', 'Developed the complete MATLAB pipeline with the NASA team, extending Zernike-based analysis to pixel-wise signal extraction at image-pixel resolution. The method achieved 0.83 nm accuracy over a 6-inch optic and was officially adopted for the NASA team’s future workflow.'], ['SNR analysis for coronagraph studies', 'Analyzed system noise and signal-to-noise ratio, and converted surface modulation into spatial-frequency modulation to support coronagraph studies.']], description: 'As a Research Associate, I developed a complete MATLAB pipeline with the NASA team, extending Zernike-based analysis to pixel-wise signal extraction at image-pixel resolution. The method achieved 0.83 nm accuracy over a 6-inch optic and was officially adopted for the team’s future workflow. I analyzed system noise and signal-to-noise ratio and converted surface modulation into spatial-frequency modulation for coronagraph studies.', outcome: 'Achieved 0.83 nm accuracy over a 6-inch optic.' },
  { id: 'inflatable-reflector', title: 'Inflatable space reflector metrology', partners: ['freefall', 'steward'], organization: 'FreeFall Aerospace collaboration', role: 'Research Associate', date: 'Jan 2026 — Present', image: 'assets/work/inflatable-mirror.png', detailImage: 'assets/work/inflatable-mirror.png', imageAlt: 'Fringe image of an inflatable mirror from the existing personal website', detailKind: 'inflatable', highlights: [['Inflatable-mirror characterization', 'Led metrology development for a 1 m inflatable mirror and identified astigmatism as its dominant aberration.'], ['High-vacuum testing & data analysis', 'Designed the high-vacuum test setup, analyzed surface-shape changes with pressure and ambient temperature, and developed the complete data-analysis workflow to deliver results to the design team.'], ['Deformable-mirror metrology', 'Characterized a custom-developed 6-inch deformable mirror, measuring relative surface changes exceeding 0.4 mm RMS.']], description: 'As a Research Associate, I led metrology development for a 1 m inflatable mirror and identified astigmatism as its dominant aberration. I designed a high-vacuum test setup, analyzed pressure- and ambient-temperature-dependent changes in surface shape, and developed the complete data-analysis workflow for the design team. I also characterized a custom-developed 6-inch deformable mirror, measuring relative surface changes exceeding 0.4 mm RMS.' },
  { id: 'bessel-wavefront-sensing', title: 'Bessel-beam wavefront sensing', detailImage: 'assets/work/bessel-wavefront-image.png', imageAlt: 'Bessel-beam intensity pattern with a diagonal dashed line and 0.1 mm scale bar, supplied by the researcher', partners: ['arizona', 'opg'], organization: 'University of Arizona', role: 'Project Architect · Project Leader', publication: 'BeZeL: Bessel-encoded Zernike learning pipeline enabling phase retrieval over a large dynamic range', publicationStatus: 'Under peer review in Optics Express.', date: 'Aug 2025 — Oct 2026', image: 'assets/work/bessel-wavefront-image.png', highlights: [['Project architecture & concept', 'Conceived Bessel-beam encoding for large-dynamic-range phase retrieval and led development of the BeZeL system architecture.'], ['Neural-network architecture', 'Designed the neural-network and physics-informed neural-network architectures for wavefront reconstruction.'], ['Phase-retrieval refinement', 'Developed a multi-loss phase-retrieval algorithm to refine neural-network estimates and reduce reconstruction error.'], ['Experimental design & validation', 'Designed and conducted experiments and processed the validation data. Achieved 0.07λ mean residual RMSE across 100 noiseless simulations with inputs up to 44.5λ PV, and 0.34λ across 100 independent experimental wavefronts averaging 3.19λ RMS and reaching 27.1λ PV.']], description: 'Conceived Bessel-beam encoding for large-dynamic-range phase retrieval and led the BeZeL project architecture. Designed neural-network and physics-informed neural-network architectures, developed multi-loss phase-retrieval refinement, and designed and conducted the experiments and data analysis.', outcome: 'Mean residual wavefront RMSE: 0.07λ across 100 noiseless simulations with inputs up to 44.5λ PV; 0.34λ across 100 independent experimental wavefronts averaging 3.19λ RMS and reaching 27.1λ PV.' },
  { id: 'fireball-2', title: 'FIREBall-2 alignment simulator', partners: ['nasa', 'caltech', 'steward'], organization: 'NASA collaboration', role: 'Research Assistant · Optical Engineer', date: 'May 2024 — May 2025', image: 'assets/work/fireball-setup.png', detailKind: 'fireball', detailImage: 'assets/work/fireball-schematic.jpg', imageAlt: 'FIREBall-2 simulator optical layout showing the collimator and scaled parabola systems above the spectrograph tank', gallery: [{src: 'assets/work/fireball-schematic.jpg', label: 'Optical layout', alt: 'FIREBall-2 simulator optical layout and spectrograph tank schematic'}, {src: 'assets/work/fireball-setup.png', label: 'Experimental setup', alt: 'FIREBall-2 simulator experimental setup with collimator, scaled parabola system, and supporting equipment'}], highlights: [['Optical design & benchmarking', 'Designed an f/2.4 simulator with a ±0.2° field range and benchmarked its point-spread function (PSF) against that of the original primary mirror.'], ['Tolerance analysis', 'Performed tolerance analysis and established a tolerance budget to guide subsequent optical alignment.'], ['System alignment & validation', 'Aligned the simulator above the spectrograph and evaluated PSFs at the guider and sensing planes in the visible and deep-ultraviolet (DUV) ranges. Measured plate scale deviated by only 0.5% from the design value.']], publication: 'Small-Scale Telescope Simulator for the Alignment Verification of FIREBall-2 Spectrograph Optics', publicationStatus: 'Under peer review in JATIS.', description: 'Designed, toleranced, and aligned a small-scale telescope simulator for FIREBall-2 spectrograph alignment verification.' },
  { id: 'bessel-alignment', title: 'Bessel beams for optical alignment', partners: ['opg', 'asml'], organization: 'Optical Perspectives Group collaboration', role: 'Research Assistant', date: 'Aug 2023 — Dec 2024', image: 'assets/work/bessel-alignment-icon.png', detailImage: 'assets/work/bessel-alignment-setup.png', detailKind: 'bessel-alignment', imageAlt: 'Bessel-beam alignment schematic and experimental setup with a point-source microscope, doublet, circular grating, and optical fiber', highlights: [['Physical-optics simulation', 'Used Zemax Physical Optics Propagation (POP) to model free-space Bessel-beam propagation and benchmarked the results against experimental data.'], ['MATLAB propagation model', 'Developed a Fresnel-propagation model in MATLAB that ran 13 times faster than Zemax and validated it against experimental measurements.'], ['Optical alignment', 'Applied Bessel beams to optical alignment, achieving an average angular error of 3.25 arcsec and a positional accuracy of 1.95 µm.']], publication: 'Quasi-ray tracing realization using a Bessel beam for optical alignment', publicationAuthors: 'Zhaowei Chen, Robert E. Parks, Bhawna Dhawan, Surya Prakash Gurunarayanan, and Daewook Kim', publicationStatus: 'Published in Optics Express 32(27), 48571–48582 (2024).', publicationUrl: 'https://doi.org/10.1364/OE.543829', description: 'Modeled Bessel-beam propagation in Zemax and MATLAB, validated both models experimentally, and applied Bessel beams to precision optical alignment.' }
];
const partnerAssets = {
  nasa: {name: 'NASA', image: 'assets/work/nasa.svg'},
  arizona: {name: 'University of Arizona', image: 'assets/work/arizona-a.svg'},
  steward: {name: 'Steward Observatory · University of Arizona', image: 'assets/work/arizona-a.svg'},
  freefall: {name: 'FreeFall Aerospace', image: 'assets/work/freefall.png'},
  opg: {name: 'Optical Perspectives Group', image: 'assets/work/optical-perspectives.png'},
  caltech: {name: 'Caltech', image: 'assets/work/caltech.png'},
  asml: {name: 'ASML', image: 'assets/work/asml.svg'},
  corlens: {name: 'Corlens', image: 'assets/work/corlens.png'}
};

// Preserve the existing project's media alongside the updated portfolio content.
const cscots = research.find(item => item.detailKind === 'cscots');
cscots.partners = ['arizona'];
cscots.gallery = [
  {src: 'Project/img/c-scots-one-hour-relative.gif', label: 'One-hour validation', alt: 'One-hour C-SCOTS and Zygo relative surface maps, difference maps, and relative surface-height RMSE'},
  {src: cscots.detailImage, label: 'Experimental setup', alt: cscots.imageAlt}
];
const bessel = research.find(item => item.title === 'Bessel-beam wavefront sensing');
bessel.gallery = [
  {src: 'Project/img/bezel-network-workflow.png', label: 'Reconstruction workflow', alt: 'BeZeL cross-attention network and physics-based phase retrieval workflow'},
  {src: 'Project/img/bessel-wavefront-experimental-setup.png', label: 'Experimental setup', alt: 'Two-camera Bessel-beam phase retrieval setup with a deformable mirror and axicon grating'},
  {src: 'Project/img/bezel-experimental-psf-stitching.png', label: 'PSF stitching', alt: 'Experimental and simulated stitched PSFs and retrieved phase maps compared with interferometry'},
  {src: bessel.detailImage, label: 'Bessel-beam pattern', alt: bessel.imageAlt}
];
const metasurface = research.find(item => item.detailKind === 'metasurface');
metasurface.gallery = [
  {src: metasurface.detailImage, label: 'Thermal measurement', alt: metasurface.imageAlt},
  {src: 'Project/img/metasurface-line-scan.mp4', kind: 'video', poster: 'Project/img/metasurface-line-scan-poster.png', label: 'Line-scan simulation', alt: 'Line-scanning deflectometry simulation and metasurface phase reconstruction'}
];

const projects = [...industry, ...research];

const projectDialog = document.getElementById('project-dialog');
const dialogImage = document.getElementById('dialog-image');
const dialogVideo = document.getElementById('dialog-video');
const dialogGallery = document.getElementById('dialog-gallery');
const dialogPanel = projectDialog.querySelector('.dialog-panel');
const dialogMedia = projectDialog.querySelector('.dialog-media');
let dialogTrigger = null;
let activeItem = null;
let mediaIndex = 0;
let mediaItems = [];
let hashBeforeDialog = '';

function make(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

function renderRows(items, target, isResearch) {
  const container = document.getElementById(target);
  items.forEach(item => {
    const article = make('article', 'work-row');
    article.id = item.id;
    const heading = make('h3', 'work-row-heading');
    const button = make('button', 'work-trigger');
    button.type = 'button';
    button.dataset.project = item.id;
    button.setAttribute('aria-haspopup', 'dialog');
    button.setAttribute('aria-controls', 'project-dialog');
    const icon = make('span', isResearch ? 'image-slot' : 'company-icon ' + item.brand);
    const image = document.createElement('img');
    image.src = item.image;
    image.alt = '';
    image.loading = 'lazy';
    icon.append(image);
    const text = make('span', 'work-row-copy');
    text.append(make('span', 'work-title', item.title));
    text.append(make('span', 'work-meta', item.organization.replace(' collaboration', '') + ' · ' + item.role));
    if (isResearch && item.partners) {
      const collaborator = make('span', 'collaborator');
      item.partners.forEach(key => {
        const partner = partnerAssets[key];
        if (!partner) return;
        const badge = make('span', 'logo-badge badge-' + key);
        const logo = document.createElement('img');
        logo.src = partner.image;
        logo.alt = '';
        logo.loading = 'lazy';
        badge.title = partner.name;
        badge.append(logo);
        collaborator.append(badge);
      });
      collaborator.setAttribute('aria-hidden', 'true');
      text.append(collaborator);
    }
    const date = make('span', 'row-date', item.date);
    const expand = make('span', 'work-expand', '\u2197');
    expand.setAttribute('aria-hidden', 'true');
    button.append(icon, text, date, expand);
    button.addEventListener('click', () => openProject(item, button));
    heading.append(button);
    article.append(heading);
    container.append(article);
  });
}

function clearMedia() {
  dialogVideo.pause();
  dialogVideo.removeAttribute('src');
  dialogVideo.removeAttribute('poster');
  dialogVideo.load();
  dialogVideo.hidden = true;
  dialogImage.removeAttribute('src');
  dialogImage.alt = '';
  dialogImage.hidden = true;
}

function showMedia(index) {
  clearMedia();
  mediaIndex = (index + mediaItems.length) % mediaItems.length;
  const media = mediaItems[mediaIndex];
  if (!media) return;
  if (media.kind === 'video') {
    dialogVideo.src = media.src;
    dialogVideo.poster = media.poster || '';
    dialogVideo.setAttribute('aria-label', media.alt || activeItem.title);
    dialogVideo.hidden = false;
    dialogVideo.load();
  } else {
    dialogImage.src = media.src;
    dialogImage.alt = media.alt || activeItem.title;
    dialogImage.hidden = false;
  }
  dialogGallery.querySelector('[data-media-caption]').textContent = media.label || activeItem.title;
  dialogGallery.querySelector('[data-media-count]').textContent = (mediaIndex + 1) + ' / ' + mediaItems.length;
}

function renderMedia(item) {
  mediaItems = item.gallery || (item.detailVideo
    ? [{src: item.detailVideo, kind: 'video', poster: item.videoPoster, alt: item.videoLabel, label: item.title}]
    : item.detailImage ? [{src: item.detailImage, alt: item.imageAlt, label: item.title}] : []);
  dialogMedia.hidden = mediaItems.length === 0;
  dialogPanel.classList.toggle('has-media', mediaItems.length > 0);
  dialogGallery.replaceChildren();
  dialogGallery.hidden = mediaItems.length < 2;
  const previous = make('button', 'media-arrow', '\u2190');
  previous.type = 'button';
  previous.title = 'Previous image or video';
  previous.setAttribute('aria-label', previous.title);
  previous.addEventListener('click', () => showMedia(mediaIndex - 1));
  const caption = make('span', 'media-caption');
  const label = make('span', '');
  label.dataset.mediaCaption = '';
  const count = make('span', 'media-count');
  count.dataset.mediaCount = '';
  caption.setAttribute('aria-live', 'polite');
  caption.setAttribute('aria-atomic', 'true');
  caption.append(label, count);
  const next = make('button', 'media-arrow', '\u2192');
  next.type = 'button';
  next.title = 'Next image or video';
  next.setAttribute('aria-label', next.title);
  next.addEventListener('click', () => showMedia(mediaIndex + 1));
  dialogGallery.append(previous, caption, next);
  if (mediaItems.length) showMedia(0);
  else clearMedia();
}

function openProject(item, trigger, updateHash = true) {
  if (projectDialog.open) return;
  dialogTrigger = trigger;
  activeItem = item;
  hashBeforeDialog = location.hash;
  document.getElementById('dialog-title').textContent = item.title;
  document.getElementById('dialog-organization').textContent = item.organization.replace(' collaboration', '');
  document.getElementById('dialog-role').textContent = item.role;
  document.getElementById('dialog-date').textContent = item.date;
  const description = document.getElementById('dialog-description');
  description.textContent = item.description + (item.outcome ? ' ' + item.outcome : '');
  description.hidden = Boolean(item.highlights?.length);
  const highlights = document.getElementById('dialog-highlights');
  highlights.replaceChildren();
  highlights.hidden = !item.highlights?.length;
  (item.highlights || []).forEach(([label, result]) => {
    const li = document.createElement('li');
    li.append(make('strong', '', label), make('span', '', result));
    highlights.append(li);
  });
  const publication = document.getElementById('dialog-publication');
  publication.replaceChildren();
  publication.hidden = !item.publication;
  if (item.publication) {
    if (item.publicationAuthors) publication.append(document.createTextNode(item.publicationAuthors + '. '));
    const title = make('cite', '', item.publication);
    if (item.publicationUrl) {
      const link = document.createElement('a');
      link.href = item.publicationUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.append(title);
      publication.append(link);
    } else publication.append(title);
    publication.append(document.createTextNode('. ' + item.publicationStatus));
  }
  renderMedia(item);
  document.documentElement.classList.add('project-modal-open');
  projectDialog.showModal();
  projectDialog.scrollTop = 0;
  if (updateHash) history.replaceState(null, '', '#' + item.id);
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    dialogPanel.animate(
      [{opacity: 0, transform: 'translateY(12px) scale(.99)'}, {opacity: 1, transform: 'none'}],
      {duration: 180, easing: 'ease-out'}
    );
  }
}

function closeProject() {
  if (!projectDialog.open) return;
  projectDialog.close();
  finishClose();
}

function finishClose() {
  if (!activeItem) return;
  clearMedia();
  document.documentElement.classList.remove('project-modal-open');
  if (activeItem && location.hash === '#' + activeItem.id) {
    const returnHash = hashBeforeDialog === '#' + activeItem.id ? '' : hashBeforeDialog;
    history.replaceState(null, '', location.pathname + location.search + returnHash);
  }
  activeItem = null;
  dialogTrigger?.focus({preventScroll: true});
}
projectDialog.addEventListener('close', () => {
  if (!projectDialog.open) finishClose();
});
projectDialog.addEventListener('cancel', event => {
  event.preventDefault();
  closeProject();
});
document.getElementById('dialog-close').addEventListener('click', closeProject);
let backdropPointerDown = false;
projectDialog.addEventListener('pointerdown', event => {
  backdropPointerDown = event.target === projectDialog;
});
projectDialog.addEventListener('click', event => {
  if (event.target === projectDialog && backdropPointerDown) closeProject();
  backdropPointerDown = false;
});
projectDialog.addEventListener('keydown', event => {
  if (event.key === 'Tab') {
    const controls = [...projectDialog.querySelectorAll('button:not([disabled]), a[href], video[controls], [tabindex="0"]')]
      .filter(control => control.getClientRects().length > 0);
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
    return;
  }
  if (event.target.closest('video') || mediaItems.length < 2) return;
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    showMedia(mediaIndex + (event.key === 'ArrowRight' ? 1 : -1));
  }
});

renderRows(industry, 'industry-list', false);
renderRows(research, 'research-list', true);
function openFromHash() {
  const item = projects.find(project => '#' + project.id === location.hash);
  if (!item) return;
  if (projectDialog.open) {
    if (activeItem === item) return;
    closeProject();
  }
  openProject(item, document.querySelector('[data-project="' + item.id + '"]'), false);
}
window.addEventListener('hashchange', openFromHash);
openFromHash();
