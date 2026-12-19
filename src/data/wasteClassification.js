import DetectionsImg from '../public/models/waste/detections.jpg'
import CanComparisonImg from '../public/models/waste/can-comparison.jpg'
import DomainShiftImg from '../public/models/waste/domain-shift.jpg'
import LiveImg from '../public/models/cards/waste-live.webp'
import LiveStill from '../public/models/cards/waste-live-still.webp'
import AppImg from '../public/models/waste/sort-app.jpg'

const wasteClassification = {
  slug: 'waste-detection-classification',
  title: 'Waste Detection & Classification',
  desc: 'A two-stage vision system that finds waste with YOLO and identifies its material with ResNet. Try it on your phone: the models run entirely in the browser.',
  tech: 'Python, PyTorch, Ultralytics YOLO, ResNet-18, ONNX Runtime Web, Databricks',
  image: DetectionsImg,
  imageAlt: 'Three outdoor photos with correct detections: a crushed can labeled metal, a cup lid labeled plastic, and a crumpled sheet labeled paper',
  categories: ['Deep Learning'],
  demo: 'https://mgvillafane.github.io/TrashClassifierYoloCNN/',
  github: 'https://github.com/mgvillafane/TrashClassifierYoloCNN',
  paper: '/papers/waste-detection-classification.pdf',
  team: [
    {
      name: 'Marcos Gomez Villafañe',
      email: 'mgomezvillafane@berkeley.edu',
    },
    {
      name: 'Fabien Florent Christian Lazes',
      email: 'fabien@berkeley.edu',
    },
    {
      name: 'Hanjoo Kim',
      email: 'hanjoo_kim@berkeley.edu',
    },
  ],
  overview: 'Does a separate material classifier improve on a YOLO detector that already predicts materials? At first, adding one made results worse. Continuing its training on the detector’s own, imperfect crops turned that loss into a gain, raising macro F1 on conveyor-belt waste from 56% to 69%. We then deployed the models as a web app that runs on a phone.',
  highlights: [
    { value: '56% → 69%', label: 'Macro F1 on SortWaste, YOLO alone vs. the post-trained pipeline' },
    { value: '99,592', label: 'Images and labeled objects unified from four datasets' },
    { value: '6 pipelines', label: 'Available to compare in the live demo' },
    { value: 'On-device', label: 'Camera frames never leave the phone' },
  ],
  simulationsTitle: 'See It Work',
  simulations: [
    {
      title: 'Finding litter outdoors',
      image: DetectionsImg,
      alt: 'A crushed can labeled metal at 96%, a cup lid labeled plastic at 99%, and a crumpled sheet labeled paper at 74%',
      caption: 'Predictions from the post-trained pipeline on photos it never saw in training. These are selected successes, cropped for detail; overall results are below. Photos: OpenLitterMap & Contributors (ODbL), via TACO.',
    },
    {
      title: 'Live on a phone',
      image: LiveImg,
      still: LiveStill,
      alt: 'Phone recording of the live demo: a wrapper on the pavement is labeled plastic, then a plastic cup and other litter in a gutter',
      narrow: true,
      caption: 'The post-trained pipeline running in the phone’s browser at a 24% confidence threshold. Two short moments from one recording; with a threshold this low, some detections in the full recording are wrong.',
    },
    {
      title: 'A second look at each object',
      image: CanComparisonImg,
      alt: 'Two sets of predictions on five soda cans. YOLO alone labels three as plastic, one as cardboard, and one as metal. With the post-trained ResNet, four are labeled metal and one plastic',
      caption: 'Both rows use the same YOLO boxes. The post-trained ResNet corrects three of the four mislabeled cans. A selected example from the TACO test set.',
    },
    {
      title: 'The live demo',
      image: AppImg,
      alt: 'The SORT web app showing a crushed bottle detected as plastic with 99% confidence',
      narrow: true,
      caption: 'Choose a model, then use your camera or a photo. The first load downloads about 80–120 MB of model weights. Photo: OpenLitterMap & Contributors (ODbL), via TACO.',
    },
    {
      title: 'Where it breaks: specializing has a cost',
      image: DomainShiftImg,
      alt: 'The same outdoor photo with two detectors. The one trained on outdoor litter labels a can as metal; after fine-tuning on conveyor-belt waste, it labels the can and several stones as waste materials such as plastic',
      caption: 'After fine-tuning on conveyor-belt waste, the detector calls the can plastic and mistakes stones for waste. It finds 84% of objects on the conveyor belt but only 20% in TACO photos, where the original detector finds 41%. Photo: OpenLitterMap & Contributors (ODbL), via TACO.',
    },
  ],
  contribution: [
    'Trained and fine-tuned the YOLO detectors on Databricks GPUs, including mapping TACO’s 60 categories to six materials',
    'Built the evaluation and post-training code that adapts the classifier to the detector’s own crops',
    'Built and deployed the web app, exporting the PyTorch models to ONNX for in-browser inference',
  ],
  featuresTitle: 'How It Works',
  featuresNavLabel: 'How It Works',
  features: [
    'Detect: a YOLO26m model finds each object and draws a box around it',
    'Classify: a ResNet-18 looks at each crop and predicts cardboard, glass, metal, paper, plastic, or trash',
    'Compare: a fine-tuned ResNet-18 beat our custom CNN on all four training-data setups, so it became the second stage',
    'Balance: weighted sampling gives every material equal weight, because 95% of SortWaste’s usable crops are plastic',
    'Adapt: with YOLO frozen, the ResNet trains for ten more epochs on crops from the detector, and validation data picks the best epoch',
    'Deploy: ONNX Runtime Web runs both models in the browser, using the GPU when available',
  ],
  datasets: [
    { name: 'SortWaste', task: 'Detection', purpose: '5,261 conveyor-belt images with 87,525 objects. Trains and tests the sorting pipeline.' },
    { name: 'TACO', task: 'Detection', purpose: '1,500 photos of litter in everyday settings. Trains the first detector, which is then fine-tuned on SortWaste, and tests how models transfer.' },
    { name: 'RealWaste', task: 'Classification', purpose: '4,752 images from a landfill. Trains the material classifier.' },
    { name: 'TrashNet', task: 'Classification', purpose: '2,527 images on clean backgrounds. Trains the material classifier.' },
  ],
  datasetCaption: 'Four public datasets mapped to one set of six materials.',
  datasetNote: 'The datasets label materials differently, so some mappings are approximate. Beverage cartons mix several materials and are left out of the classifier comparison.',
  technologyOverview: 'PyTorch and Ultralytics handle training on Databricks GPUs. The trained models are exported to ONNX and served as a static site on GitHub Pages, so the demo needs no backend.',
  outcomesTitle: 'Results',
  outcomesNavLabel: 'Results',
  outcomesIntro: 'Each dataset’s three systems share the same detected boxes, so the differences come only from how materials are classified. We focus on macro F1, which weights every material equally: on SortWaste, 96% of these objects are plastic, so accuracy alone is misleading.',
  resultsTable: {
    caption: 'Held-out test results on correctly located objects: 8,009 from SortWaste and 247 from TACO. Missed objects are not counted.',
    columns: ['System', 'SortWaste macro F1', 'SortWaste accuracy', 'TACO macro F1', 'TACO accuracy'],
    rows: [
      ['YOLO alone', '56.1%', '91.0%', '45.5%', '59.5%'],
      ['YOLO + ResNet', '48.7%', '80.9%', '27.1%', '38.1%'],
      ['YOLO + ResNet, post-trained', '69.3%', '97.0%', '45.9%', '64.0%'],
    ],
  },
  outcomes: [
    'The gains came from the rare materials: on SortWaste, F1 rose from 45% to 67% for metal and from 28% to 42% for cardboard',
    'On outdoor litter, post-training raised accuracy by about 4 points over YOLO alone, but macro F1 barely changed',
    'Training data mattered: a classifier trained only on TrashNet’s clean backgrounds fell from 90% macro F1 on TrashNet to 35% on RealWaste’s landfill images. Training on both reached 93% and 89%',
    'Finding objects is now the main limit outdoors: even the detector trained on TACO locates only 41% of test objects',
    'Limits: each setup was trained once and the TACO test set is small, so differences of a few points there are not conclusive',
  ],
}

export default wasteClassification
