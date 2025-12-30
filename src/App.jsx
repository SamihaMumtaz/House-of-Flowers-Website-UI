import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import './App.css';
import TopNavbar from './Components/TopNavbar';
import Navbar from './Components/Navbar';
import Home from './Components/PageComponents/Home';
import Login from './Components/SubComponents/Navbar/Login';
import Privacy from './Components/SubComponents/Navbar/Privacy';
import Cart from './Components/SubComponents/Navbar/Cart';
import Search from './Components/SubComponents/Navbar/Search';
import All from './Components/PageComponents/All';
import TheProposal from './Components/SubComponents/All/TheProposal';
import FlowerBunch from './Components/SubComponents/All/FlowerBunch';
import MajesticMedley from './Components/SubComponents/All/MajesticMedley';
import WarmsHugs from './Components/SubComponents/All/WarmsHugs';
import WhiteWonders from './Components/SubComponents/All/WhiteWonders';
import AlwaysForever from './Components/SubComponents/All/AlwaysForever';
import WinterFresh from './Components/SubComponents/All/WinterFresh';
import BlushAllure from './Components/SubComponents/All/BlushAllure';
import ColorfulSummer from './Components/SubComponents/All/ColorfulSummer';
import ALittleSomething from './Components/SubComponents/All/ALittleSomething';
import ExternalLove from './Components/SubComponents/All/ExternalLove';
import BumbleBee from './Components/SubComponents/All/BumbleBee';
import LavishLuster from './Components/SubComponents/All/LavishLuster';
import WinterWhisper from './Components/SubComponents/All/WinterWhisper';
import JustBecause from './Components/SubComponents/All/JustBecause';
import PrettyPetals from './Components/SubComponents/All/PrettyPetals';
import Xoxo from './Components/SubComponents/All/Xoxo';
import Beautyfull from './Components/SubComponents/All/Beautyfull';
import HappyMommy from './Components/SubComponents/All/HappyMommy';
import FatherPride from './Components/SubComponents/All/FatherPride';
import HoneyDew from './Components/SubComponents/All/HoneyDew';
import Florasion from './Components/SubComponents/All/Florasion';
import SweetPinkSymphony from './Components/SubComponents/All/SweetPinkSymphony';
import SweetSerenity from './Components/SubComponents/All/SweetSerenity';
import Wanderlust from './Components/SubComponents/All/Wanderlust';
import Glow from './Components/SubComponents/All/Glow';
import SweeteAffairs from './Components/SubComponents/All/SweeteAffairs';
import SummerMagic from './Components/SubComponents/All/SummerMagic';
import DeepDesire from './Components/SubComponents/All/DeepDesire';
import FerreroBouquet from './Components/SubComponents/All/FerreroBouquet';
import SweetSerenity2 from './Components/SubComponents/All/SweetSerenity2';
import Gradulations from './Components/SubComponents/All/Gradulations';
import Diva from './Components/SubComponents/All/Diva';
import Bliss from './Components/SubComponents/All/Bliss';
import HeartCupcake from './Components/SubComponents/All/HeartCupcake';
import RubyWoo from './Components/SubComponents/All/RubyWoo';
import Twilight from './Components/SubComponents/All/Twilight';
import SupperDad from './Components/SubComponents/All/SupperDad';
import GoldenTreats from './Components/SubComponents/All/GoldenTreats';
import BloomOfLoves from './Components/SubComponents/All/BloomOfLoves';
import CottonCandy from './Components/SubComponents/All/CottonCandy';
import BurstOfJoy from './Components/SubComponents/All/BurstOfJoy';
import BestEverDad from './Components/SubComponents/All/BestEverDad';
import IvorySplendor from './Components/SubComponents/All/IvorySplendor';
import BeMyValentine from './Components/SubComponents/All/BeMyValentine';
import RosyRadiance from './Components/SubComponents/All/RosyRadiance';
import CoralCharm from './Components/SubComponents/All/CoralCharm';
import QueenQuotient from './Components/SubComponents/All/QueenQuotient';
import CloudNine from './Components/SubComponents/All/CloudNine';
import RusticTreat from './Components/SubComponents/All/RusticTreat';
import PurePassion from './Components/SubComponents/All/PurePassion';
import Flamingo from './Components/SubComponents/All/Flamingo';
import DarlingMum from './Components/SubComponents/All/DarlingMum';
import ReadHavenTreat from './Components/SubComponents/All/ReadHavenTreat';
import LoveYouDad from './Components/SubComponents/All/LoveYouDad';
import CalmingCobalt from './Components/SubComponents/All/CalmingCobalt';
import LavenderBlissBasket from './Components/SubComponents/All/LavenderBlissBasket';
import ForeverFloralAffair from './Components/SubComponents/All/ForeverFloralAffair';
import FestiveBasket from './Components/SubComponents/All/FestiveBasket';
import ScarletBliss from './Components/SubComponents/All/ScarletBliss';
import RosyDelight from './Components/SubComponents/All/RosyDelight';
import GoldenReverie from './Components/SubComponents/All/GoldenReverie';
import FloraFascination from './Components/SubComponents/All/FloraFascination';
import LoveYouMom from './Components/SubComponents/All/LoveYouMom';
import CandyCloud from './Components/SubComponents/All/CandyCloud';
import EidBlessing from './Components/SubComponents/All/EidBlessing';
import PassionPosy from './Components/SubComponents/All/PassionPosy';
import VivaGlam from './Components/SubComponents/All/VivaGlam';
import RedNouveau from './Components/SubComponents/All/RedNouveau';
import StuddedKiss from './Components/SubComponents/All/StuddedKiss';
import GiftCard from './Components/SubComponents/All/GiftCard';
import BlosomBuddy from './Components/SubComponents/All/BlosomBuddy';
import Bouquets from './Components/PageComponents/Bouquets';
import Bouquetsofflowers from './Components/PageComponents/Bouquetsofflowers';
import Boxes from './Components/PageComponents/Boxes';
import Cupcakes from './Components/PageComponents/Cupcakes';
import Jewellery from './Components/PageComponents/Jewellery';
import FatherDay from './Components/PageComponents/FatherDay';
import HappyBirthday from './Components/PageComponents/HappyBirthday';
import MotherDay from './Components/PageComponents/MotherDay';
import GetWellSoon from './Components/PageComponents/GetWellSoon';
import Congratulations from './Components/PageComponents/Congratulations';
import ExpressYourLove from './Components/PageComponents/ExpressYourLove';
import HappyAnniversary from './Components/PageComponents/HappyAnniversary';
import ValentinesDay from './Components/PageComponents/ValentinesDay';
import RamadanMubarak from './Components/PageComponents/RamadanMubarak';
import Eid from './Components/PageComponents/Eid';
import SubstitutionPolice from './Components/SubComponents/Discover/SubstitutionPolice';
import DeliverInfo from './Components/SubComponents/Discover/DeliverInfo';
import AboutTheShop from './Components/SubComponents/Discover/AboutTheShop';
import FestiveFrostingCupcakes from './Components/SubComponents/Cupcakes/FestiveFrostingCupcakes';
import PinkLagoonCupcakes from './Components/SubComponents/Cupcakes/PinkLagoonCupcakes';
import SunsetSwirls from './Components/SubComponents/Cupcakes/SunsetSwirls';
import SunflowerCupcakes from './Components/SubComponents/Cupcakes/SunflowerCupcakes';
import SweetTokensCupcakes from './Components/SubComponents/Cupcakes/SweetTokensCupcakes';
import WhiteGoldThemeCupcakes from './Components/SubComponents/Cupcakes/WhiteGoldThemeCupcakes';
import ItsGirlCupcakes from './Components/SubComponents/Cupcakes/ItsGirlCupcakes';
import PastelHuesCupcakes from './Components/SubComponents/Cupcakes/PastelHuesCupcakes';
import VioletCupcakes from './Components/SubComponents/Cupcakes/VioletCupcakes';
import MomentCupcakes from './Components/SubComponents/Cupcakes/MomentCupcakes';
import SummerFreshCupcakes from './Components/SubComponents/Cupcakes/SummerFreshCupcakes';
import FloralAnyDayCupcakes from './Components/SubComponents/Cupcakes/FloralAnyDayCupcakes';
import YouStoleMyHeartCupcakes from './Components/SubComponents/Cupcakes/YouStoleMyHeartCupcakes';
import CupcakesFlowerBunchLarge from './Components/SubComponents/Cupcakes/CupcakesFlowerBunchLarge';
import NewButtercreamCupcakes from './Components/SubComponents/Cupcakes/NewButtercreamCupcakes';
import CupcakesFlowerBunchSmall from './Components/SubComponents/Cupcakes/CupcakesFlowerBunchSmall';
import SweetResolutionsCupcakes from './Components/SubComponents/Cupcakes/SweetResolutionsCupcakes';
import Boutonniere from './Components/SubComponents/Jewellery/Boutonniere';
import FatherDayAllButtercreamCupcakes from './Components/SubComponents/Cupcakes/FatherDayAllButtercreamCupcakes';
import PinkRush from './Components/SubComponents/All/PinkRush';
import PetalPinkPrism from './Components/SubComponents/All/PetalPinkPrism';
import Blush from './Components/SubComponents/All/Blush';
import FloralImprints from './Components/SubComponents/All/FloralImprints';
import ReturnPolicy from './Components/SubComponents/Footer/ReturnPolicy';
import TermsConditions from './Components/SubComponents/Footer/TermsConditions';
import Footer from './Components/Footer';
import FAQ from './Components/SubComponents/Footer/FAQ';
import Blogs from './Components/SubComponents/Footer/Blogs';
import FlowerCare from './Components/SubComponents/Footer/FlowerCare';
import StoreLocator from './Components/SubComponents/Footer/StoreLocator';
import FloralCare from './Components/SubComponents/Footer/FloralCare';
import PrivacyPolicy from './Components/SubComponents/Footer/PrivacyPolicy';

const AppContent = () => {
  const location = useLocation();
  const hideUI = ["/login", "/cart", "/searchicon"].includes(location.pathname);
  return (
    <>
      {!hideUI && <TopNavbar />}
      {!hideUI && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/searchicon" element={<Search />} />
        <Route path="/all" element={<All />} />
        <Route path="/theproposal" element={<TheProposal />} />
        <Route path="/flowerbunch" element={<FlowerBunch />} />
        <Route path="/majestic-medley" element={<MajesticMedley />} />
        <Route path="/warmshugs" element={<WarmsHugs />} />
        <Route path="/whitewonders" element={<WhiteWonders />} />
        <Route path="/always-forever" element={<AlwaysForever />} />
        <Route path="/winterfresh" element={<WinterFresh />} />
        <Route path="/blushallure" element={<BlushAllure />} />
        <Route path="/colorful-summer" element={<ColorfulSummer />} />
        <Route path="/a-little-something" element={<ALittleSomething />} />
        <Route path="/external-love" element={<ExternalLove />} />
        <Route path="/bumble-bee" element={<BumbleBee />} />
        <Route path="/lavish-luster" element={<LavishLuster />} />
        <Route path="/winter-whisper" element={<WinterWhisper />} />
        <Route path="/just-because" element={<JustBecause />} />
        <Route path="/pretty-petal" element={<PrettyPetals />} />
        <Route path="/xoxo" element={<Xoxo />} />
        <Route path="/beautyfull" element={<Beautyfull />} />
        <Route path="/happy-mommy" element={<HappyMommy />} />
        <Route path="/fathers-pride" element={<FatherPride />} />
        <Route path="/honey-dew" element={<HoneyDew />} />
        <Route path="/florasion" element={<Florasion />} />
        <Route path="/sweete-pink-symphony" element={<SweetPinkSymphony />} />
        <Route path="/sweet-serenity" element={<SweetSerenity />} />
        <Route path="/wanderlust" element={<Wanderlust />} />
        <Route path="/glow" element={<Glow />} />
        <Route path="/sweet-affairs" element={<SweeteAffairs />} />
        <Route path="/summer-magic" element={<SummerMagic />} />
        <Route path="/deep-desire" element={<DeepDesire />} />
        <Route path="/ferrero-bouquet" element={<FerreroBouquet />} />
        <Route path="/sweet-serenity2" element={<SweetSerenity2 />} />
        <Route path="/gradulations" element={<Gradulations />} />
        <Route path="/diva" element ={<Diva />} />
        <Route path="/bliss" element={<Bliss />} />
        <Route path="/heart-cupcake" element={<HeartCupcake />} />
        <Route path="/ruby-woo" element={<RubyWoo />} />
        <Route path="/twilight" element={<Twilight />} />
        <Route path="/supperdad" element={<SupperDad />} />
        <Route path="/golden-treats" element={<GoldenTreats />} />
        <Route path="/blooms-of-love" element={<BloomOfLoves />} />
        <Route path="/cotton-candy" element={<CottonCandy />} />
        <Route path="/burst-of-joy" element={<BurstOfJoy />} />
        <Route path="/best-dad-ever" element={<BestEverDad />} />
        <Route path="/ivory-splendor" element={<IvorySplendor />} />
        <Route path="/be-my-valentine" element={<BeMyValentine />} />
        <Route path="/rosy-radiance" element={<RosyRadiance />} />
        <Route path="/coral-charm" element={<CoralCharm />} />
        <Route path="/queen-qoutient" element={<QueenQuotient />} />
        <Route path="/cloud-nine" element={<CloudNine />} />
        <Route path="/rustic-treat" element={<RusticTreat />} />
        <Route path="/pure-passion" element={<PurePassion />} />
        <Route path="/flamingo" element={<Flamingo />} />
        <Route path="/darling-mum" element={<DarlingMum />} />
        <Route path="/red-haven-treats" element={<ReadHavenTreat />} />
        <Route path="/love-you-dad" element={<LoveYouDad />} />
        <Route path="/calmimg-cobalt" element={<CalmingCobalt />} />
        <Route path="/lavender-bliss-basket" element={<LavenderBlissBasket />} />
        <Route path="/forever-floral-affair" element={<ForeverFloralAffair />} />
        <Route path="/festive-basket" element={<FestiveBasket />} />
        <Route path="/scarlet-bliss" element={<ScarletBliss />} />
        <Route path="/rosy-delight" element={<RosyDelight />} />
        <Route path="/golden-reverie" element={<GoldenReverie />} />
        <Route path="/flora-fascination" element={<FloraFascination />} />
        <Route path="/love-you-mom" element={<LoveYouMom />} />
        <Route path="/candy-clouds" element={<CandyCloud />} />
        <Route path="/eidblessings" element={<EidBlessing />} />
        <Route path="/passion-posy" element={<PassionPosy />} />
        <Route path="/viva-glam" element={<VivaGlam />} />
        <Route path="/red-nouveau" element={<RedNouveau />} />
        <Route path="/studded-kiss" element={<StuddedKiss />} />
        <Route path="/gift-cards" element={<GiftCard />} />
        <Route path="/blosom-buddy" element={<BlosomBuddy />} />
        <Route path="/bouquets" element={<Bouquets />} />
        <Route path="/bouquets-of-flowers" element={<Bouquetsofflowers />} />
        <Route path="/boxes" element={<Boxes />} />
        <Route path="/cupcakes" element={<Cupcakes />} />
        <Route path="/jewellery" element={<Jewellery />} />
        <Route path="/occasions" element={<All />} />
        <Route path="/father-day" element={<FatherDay />} />
        <Route path="/happy-birhtday" element={<HappyBirthday />} />
        <Route path="/mother-day" element={<MotherDay />} />
        <Route path="/get-well-soon" element={<GetWellSoon />} />
        <Route path="/congratulations" element={<Congratulations />} />
        <Route path="/express-your-love" element={<ExpressYourLove />} />
        <Route path="/happy-anniversary" element={<HappyAnniversary />} />
        <Route path="/valentines-day" element={<ValentinesDay />} />
        <Route path="/ramadan-mubarak" element={<RamadanMubarak />} />
        <Route path="/eid" element={<Eid />} />
        <Route path="/substitution-policy" element={<SubstitutionPolice />} />
        <Route path="/delivery-info" element={<DeliverInfo />} />
        <Route path="/about-the-shop" element={<AboutTheShop />} />
        <Route path="/festive-frosting-cupcakes" element={<FestiveFrostingCupcakes />} />
        <Route path="/pink-lagoon-cupcakes" element={<PinkLagoonCupcakes />} />
        <Route path="/sunset-swirls" element={<SunsetSwirls />} />
        <Route path="/sunflower-cupcakes" element={<SunflowerCupcakes />} />
        <Route path="/sweet-tokens-cupcakes" element={<SweetTokensCupcakes />} />
        <Route path="/white-gold-theme-cupcakes" element={<WhiteGoldThemeCupcakes />} />
        <Route path="/its-a-girl-cupcakes" element={<ItsGirlCupcakes />} />
        <Route path="/pastel-hues-cupcakes" element={<PastelHuesCupcakes />} />
        <Route path="/violet-cupcakes" element={<VioletCupcakes />} />
        <Route path="/moment-cupcakes" element={<MomentCupcakes />} />
        <Route path="/summer-fresh-cupcakes" element={<SummerFreshCupcakes />} />
        <Route path="/floral-any-day-cupcakes" element={<FloralAnyDayCupcakes />} />
        <Route path="/you-stole-my-heart-cupcakes" element={<YouStoleMyHeartCupcakes />} />
        <Route path="/cupckaes-flower-bunch-large" element={<CupcakesFlowerBunchLarge />} />
        <Route path="/new-buttercream-cupcakes" element={<NewButtercreamCupcakes />} />
        <Route path="/cupcakes-flower-bunch-small" element={<CupcakesFlowerBunchSmall />} />
        <Route path="/sweet-resolutions-cupcakes" element={<SweetResolutionsCupcakes />} />
        <Route path="/boutonniere" element={<Boutonniere />} />
        <Route path="/father-day-all-buttercream-cupcakes" element={<FatherDayAllButtercreamCupcakes />} />
        <Route path="/pink-rush" element={<PinkRush />} />
        <Route path="/petal-pink-prism" element={<PetalPinkPrism />} />
        <Route path="/blush" element={<Blush />} />
        <Route path="/floral-imprints" element={<FloralImprints />} />
        <Route path="/returns-policy" element={<ReturnPolicy />} />
        <Route path="/terms&conditions" element={<TermsConditions />} />
        <Route path="/FAQ" element={<FAQ />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/flower-care" element={<FlowerCare />} />
        <Route path="/store-locator" element={<StoreLocator />} />
        <Route path="/floral-care" element={<FloralCare />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      </Routes>
      {!hideUI && <Footer />}
    </>
  );
}

function App() {
  return (
      <AppContent />
  );
}

export default App;
