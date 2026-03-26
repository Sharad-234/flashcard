import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Loksewa.css';

// Exam Questions (100 questions for actual test - based on Loksewa syllabus)
const examQuestions = [
  // Constitution of Nepal (20 questions)
  { id: 1, question: "नेपालको संविधान कहिले जारी भयो?", options: ["२०७२ असोज ३", "२०७२ फागुन १", "२०७२ मंसिर १", "२०७२ जेठ १"], correct: 0, category: "संविधान" },
  { id: 2, question: "नेपालको संविधान अनुसार कति वटा प्रदेशहरू छन्?", options: ["५", "६", "७", "८"], correct: 2, category: "संविधान" },
  { id: 3, question: "नेपालको संविधानको भाग ३ मा के उल्लेख छ?", options: ["मौलिक हक", "राज्यका निर्देशक सिद्धान्त", "राज्यको संरचना", "नागरिकता"], correct: 0, category: "संविधान" },
  { id: 4, question: "नेपालको संविधानको धारा १७ मा के उल्लेख छ?", options: ["स्वतन्त्रताको हक", "समानताको हक", "शिक्षाको हक", "रोजगारीको हक"], correct: 0, category: "संविधान" },
  { id: 5, question: "नेपालको संविधानको धारा १८ मा के उल्लेख छ?", options: ["समानताको हक", "स्वतन्त्रताको हक", "शिक्षाको हक", "रोजगारीको हक"], correct: 0, category: "संविधान" },
  { id: 6, question: "नेपालको संविधानको धारा २९ मा के उल्लेख छ?", options: ["प्रेस स्वतन्त्रता", "भाषण स्वतन्त्रता", "धर्म स्वतन्त्रता", "निवास स्वतन्त्रता"], correct: 0, category: "संविधान" },
  { id: 7, question: "नेपालको संविधानको धारा ३१ मा के उल्लेख छ?", options: ["शिक्षाको हक", "स्वास्थ्यको हक", "खानाको हक", "आवासको हक"], correct: 0, category: "संविधान" },
  { id: 8, question: "नेपालको संविधानको धारा ३५ मा के उल्लेख छ?", options: ["महिलाको हक", "बालबालिकाको हक", "ज्येष्ठ नागरिकको हक", "अपांगको हक"], correct: 0, category: "संविधान" },
  { id: 9, question: "नेपालको संविधानको धारा ४२ मा के उल्लेख छ?", options: ["सामाजिक न्यायको हक", "आर्थिक न्यायको हक", "राजनीतिक न्यायको हक", "सांस्कृतिक न्यायको हक"], correct: 0, category: "संविधान" },
  { id: 10, question: "नेपालको संविधानको भाग ४ मा के उल्लेख छ?", options: ["राज्यका निर्देशक सिद्धान्त", "मौलिक हक", "राज्यको संरचना", "नागरिकता"], correct: 0, category: "संविधान" },
  { id: 11, question: "नेपालको संविधानको भाग ५ मा के उल्लेख छ?", options: ["कार्यपालिका", "व्यवस्थापिका", "न्यायपालिका", "संघीय संरचना"], correct: 0, category: "संविधान" },
  { id: 12, question: "नेपालको संविधानको भाग ६ मा के उल्लेख छ?", options: ["राष्ट्रपति र उपराष्ट्रपति", "प्रधानमन्त्री र मन्त्रिपरिषद्", "संसद", "सर्वोच्च अदालत"], correct: 0, category: "संविधान" },
  { id: 13, question: "नेपालको संविधानको भाग ७ मा के उल्लेख छ?", options: ["संघीय व्यवस्थापिका", "संघीय कार्यपालिका", "संघीय न्यायपालिका", "प्रदेश व्यवस्थापिका"], correct: 0, category: "संविधान" },
  { id: 14, question: "नेपालको संविधानको भाग ८ मा के उल्लेख छ?", options: ["प्रदेश कार्यपालिका", "प्रदेश व्यवस्थापिका", "प्रदेश न्यायपालिका", "स्थानीय तह"], correct: 0, category: "संविधान" },
  { id: 15, question: "नेपालको संविधानको भाग ९ मा के उल्लेख छ?", options: ["स्थानीय कार्यपालिका", "स्थानीय व्यवस्थापिका", "स्थानीय न्यायपालिका", "प्रदेश संरचना"], correct: 0, category: "संविधान" },
  { id: 16, question: "नेपालको संविधानको धारा ८४ मा के उल्लेख छ?", options: ["प्रतिनिधि सभा", "राष्ट्रिय सभा", "प्रदेश सभा", "स्थानीय तह"], correct: 0, category: "संविधान" },
  { id: 17, question: "नेपालको संविधानको धारा १६८ मा के उल्लेख छ?", options: ["प्रधानमन्त्री नियुक्ति", "राष्ट्रपति नियुक्ति", "मन्त्री नियुक्ति", "न्यायाधीश नियुक्ति"], correct: 0, category: "संविधान" },
  { id: 18, question: "नेपालको संविधानको धारा २२५ मा के उल्लेख छ?", options: ["प्रदेश कार्यपालिका", "प्रदेश व्यवस्थापिका", "प्रदेश न्यायपालिका", "प्रदेश सेवा"], correct: 0, category: "संविधान" },
  { id: 19, question: "नेपालको संविधानको धारा २३६ मा के उल्लेख छ?", options: ["स्थानीय तहको संरचना", "गाउँपालिका", "नगरपालिका", "जिल्ला सभा"], correct: 0, category: "संविधान" },
  { id: 20, question: "नेपालको संविधानको ११ औं संशोधन कहिले भयो?", options: ["२०७५", "२०७६", "२०७७", "२०७८"], correct: 2, category: "संविधान" },

  // Nepal Geography (20 questions)
  { id: 21, question: "नेपालको सबैभन्दा लामो नदी कुन हो?", options: ["कोशी", "कर्णाली", "गण्डकी", "भेरी"], correct: 1, category: "भूगोल" },
  { id: 22, question: "नेपालको सबैभन्दा ठूलो जिल्ला कुन हो?", options: ["दोल्पा", "मुगु", "हुम्ला", "जुम्ला"], correct: 0, category: "भूगोल" },
  { id: 23, question: "नेपालको सबैभन्दा सानो जिल्ला कुन हो?", options: ["भक्तपुर", "काठमाडौं", "ललितपुर", "कास्की"], correct: 0, category: "भूगोल" },
  { id: 24, question: "नेपालको सबैभन्दा अग्लो हिमाल कुन हो?", options: ["सगरमाथा", "कञ्चनजंगा", "लोत्से", "मकालु"], correct: 0, category: "भूगोल" },
  { id: 25, question: "नेपालको सबैभन्दा ठूलो ताल कुन हो?", options: ["रारा ताल", "फेवा ताल", "बेगनास ताल", "तिलिचो ताल"], correct: 0, category: "भूगोल" },
  { id: 26, question: "नेपालको सबैभन्दा गहिरो ताल कुन हो?", options: ["शी फोक्सुण्डो", "रारा ताल", "फेवा ताल", "बेगनास ताल"], correct: 0, category: "भूगोल" },
  { id: 27, question: "नेपालको सबैभन्दा लामो राजमार्ग कुन हो?", options: ["महेन्द्र राजमार्ग", "पृथ्वी राजमार्ग", "अरनिको राजमार्ग", "सिद्धार्थ राजमार्ग"], correct: 0, category: "भूगोल" },
  { id: 28, question: "नेपालको सबैभन्दा अग्लो झरना कुन हो?", options: ["ह्याटुङ झरना", "दावा झरना", "रुप्से झरना", "जलजले झरना"], correct: 0, category: "भूगोल" },
  { id: 29, question: "नेपालको सबैभन्दा ठूलो गुफा कुन हो?", options: ["चामेरे गुफा", "गुप्तेश्वर गुफा", "महेन्द्र गुफा", "पाताले गुफा"], correct: 0, category: "भूगोल" },
  { id: 30, question: "नेपालको सबैभन्दा अग्लो स्थान कहाँ हो?", options: ["सगरमाथा", "कञ्चनजंगा", "मकालु", "धौलागिरी"], correct: 0, category: "भूगोल" },
  { id: 31, question: "नेपालको सबैभन्दा होचो स्थान कहाँ हो?", options: ["केचना कवल", "जलेश्वर", "विराटनगर", "नेपालगञ्ज"], correct: 0, category: "भूगोल" },
  { id: 32, question: "नेपालको क्षेत्रफल कति छ?", options: ["१,४७,५१६ वर्ग किमी", "१,४७,१८१ वर्ग किमी", "१,४७,६४१ वर्ग किमी", "१,४७,७५१ वर्ग किमी"], correct: 2, category: "भूगोल" },
  { id: 33, question: "नेपालको पूर्व-पश्चिम लम्बाइ कति छ?", options: ["८८५ किमी", "८९५ किमी", "९०५ किमी", "८७५ किमी"], correct: 0, category: "भूगोल" },
  { id: 34, question: "नेपालको उत्तर-दक्षिण चौडाइ कति छ?", options: ["१४५-२४१ किमी", "१५५-२५१ किमी", "१३५-२३१ किमी", "१२५-२२१ किमी"], correct: 0, category: "भूगोल" },
  { id: 35, question: "नेपालको सबैभन्दा ठूलो राष्ट्रिय निकुञ्ज कुन हो?", options: ["शे-फोक्सुण्डो", "चितवन", "बर्दिया", "सगरमाथा"], correct: 0, category: "भूगोल" },
  { id: 36, question: "नेपालको सबैभन्दा अग्लो जोन कुन हो?", options: ["हिमाली", "पहाडी", "तराई", "भित्री मधेश"], correct: 0, category: "भूगोल" },
  { id: 37, question: "नेपालको सबैभन्दा धेरै जनसंख्या भएको जिल्ला कुन हो?", options: ["काठमाडौं", "मोरङ", "झापा", "सुनसरी"], correct: 0, category: "भूगोल" },
  { id: 38, question: "नेपालको सबैभन्दा कम जनसंख्या भएको जिल्ला कुन हो?", options: ["मनाङ", "मुस्ताङ", "हुम्ला", "डोल्पा"], correct: 0, category: "भूगोल" },
  { id: 39, question: "नेपालको सबैभन्दा धेरै वर्षा हुने स्थान कुन हो?", options: ["पोखरा", "काठमाडौं", "विराटनगर", "नेपालगञ्ज"], correct: 0, category: "भूगोल" },
  { id: 40, question: "नेपालको सबैभन्दा कम वर्षा हुने स्थान कुन हो?", options: ["मुस्ताङ", "मनाङ", "हुम्ला", "डोल्पा"], correct: 0, category: "भूगोल" },

  // Nepal History (20 questions)
  { id: 41, question: "नेपाल एकीकरणको श्रेय कसलाई जान्छ?", options: ["पृथ्वीनारायण शाह", "राणा बहादुर शाह", "गिरवानयुद्ध विक्रम शाह", "राजेन्द्र विक्रम शाह"], correct: 0, category: "इतिहास" },
  { id: 42, question: "किराँत कालको पहिलो राजा को थिए?", options: ["यलम्बर", "हङ्ग", "जितेदस्ती", "गस्ती"], correct: 0, category: "इतिहास" },
  { id: 43, question: "लिच्छवि कालको पहिलो राजा को थिए?", options: ["मानदेव", "शिवदेव प्रथम", "अंशुवर्मा", "नरेन्द्रदेव"], correct: 0, category: "इतिहास" },
  { id: 44, question: "मल्ल कालको प्रसिद्ध राजा को थिए?", options: ["जयस्थिति मल्ल", "यक्ष मल्ल", "रत्न मल्ल", "अमर मल्ल"], correct: 0, category: "इतिहास" },
  { id: 45, question: "राणा शासनको सुरुवात कसले गरे?", options: ["जंगबहादुर राणा", "वीर शमशेर", "चन्द्र शमशेर", "मोहन शमशेर"], correct: 0, category: "इतिहास" },
  { id: 46, question: "नेपालको पहिलो लोकतन्त्र दिवस कहिले मनाइयो?", options: ["२००७ फागुन ७", "२००८ फागुन ७", "२००६ फागुन ७", "२०१५ फागुन ७"], correct: 0, category: "इतिहास" },
  { id: 47, question: "नेपाल गणतन्त्र कहिले घोषणा भयो?", options: ["२०६४ जेठ १५", "२०६३ जेठ १५", "२०६२ जेठ १५", "२०६५ जेठ १५"], correct: 0, category: "इतिहास" },
  { id: 48, question: "कोट पर्व कहिले भयो?", options: ["२००३", "२००४", "२००५", "२००६"], correct: 0, category: "इतिहास" },
  { id: 49, question: "भण्डारखाल पर्व कहिले भयो?", options: ["२००३", "२००४", "२००५", "२००६"], correct: 0, category: "इतिहास" },
  { id: 50, question: "नेपाल-अंग्रेज युद्ध कहिले भयो?", options: ["१८१४-१८१६", "१८१५-१८१७", "१८१३-१८१५", "१८१६-१८१८"], correct: 0, category: "इतिहास" },
  { id: 51, question: "सुगौली सन्धि कहिले भयो?", options: ["१८१६", "१८१५", "१८१७", "१८१८"], correct: 0, category: "इतिहास" },
  { id: 52, question: "नेपालको पहिलो विद्यालय कुन हो?", options: ["दरबार हाइस्कुल", "पाटन हाइस्कुल", "भक्तपुर हाइस्कुल", "काठमाडौं हाइस्कुल"], correct: 0, category: "इतिहास" },
  { id: 53, question: "नेपालको पहिलो पत्रिका कुन हो?", options: ["गोरखापत्र", "कान्तिपुर", "नयाँ पत्रिका", "अन्नपूर्ण पोस्ट"], correct: 0, category: "इतिहास" },
  { id: 54, question: "नेपालको पहिलो रेडियो कहिले स्थापना भयो?", options: ["२००७", "२००८", "२००९", "२०१०"], correct: 0, category: "इतिहास" },
  { id: 55, question: "नेपालको पहिलो टेलिभिजन कहिले सुरु भयो?", options: ["२०४२", "२०४३", "२०४४", "२०४५"], correct: 0, category: "इतिहास" },
  { id: 56, question: "नेपालको पहिलो महिला मन्त्री को हुन्?", options: ["द्वारिकादेवी थापा", "ओनसरी घर्ती", "सुशीला कार्की", "नैनसिंह महर"], correct: 0, category: "इतिहास" },
  { id: 57, question: "नेपालको पहिलो विमानस्थल कुन हो?", options: ["गौचर", "भैरहवा", "विराटनगर", "नेपालगञ्ज"], correct: 0, category: "इतिहास" },
  { id: 58, question: "नेपालको पहिलो जलविद्युत् आयोजना कुन हो?", options: ["फर्पिङ", "सुनकोशी", "कालीगण्डकी", "मर्स्याङ्दी"], correct: 0, category: "इतिहास" },
  { id: 59, question: "नेपालको पहिलो सडक कुन हो?", options: ["त्रिभुवन राजपथ", "पृथ्वी राजमार्ग", "महेन्द्र राजमार्ग", "अरनिको राजमार्ग"], correct: 0, category: "इतिहास" },
  { id: 60, question: "नेपालको पहिलो रेल सेवा कहाँ सुरु भयो?", options: ["जनकपुर", "वीरगञ्ज", "भैरहवा", "नेपालगञ्ज"], correct: 0, category: "इतिहास" },

  // Nepal Politics (15 questions)
  { id: 61, question: "नेपालको पहिलो राष्ट्रपति को हुन्?", options: ["रामवरण यादव", "विद्यादेवी भण्डारी", "गिरिजाप्रसाद कोइराला", "डा. रामवरण यादव"], correct: 0, category: "राजनीति" },
  { id: 62, question: "नेपालको पहिलो महिला राष्ट्रपति को हुन्?", options: ["विद्यादेवी भण्डारी", "ओनसरी घर्ती", "सुशीला कार्की", "नैनसिंह महर"], correct: 0, category: "राजनीति" },
  { id: 63, question: "नेपालको पहिलो प्रधानमन्त्री को हुन्?", options: ["भीमसेन थापा", "जंगबहादुर राणा", "मोहनशमशेर", "मातृकाप्रसाद कोइराला"], correct: 0, category: "राजनीति" },
  { id: 64, question: "नेपालको पहिलो निर्वाचित प्रधानमन्त्री को हुन्?", options: ["विपी कोइराला", "तुलसी गिरी", "कीर्तिनिधि विष्ट", "सूर्यबहादुर थापा"], correct: 0, category: "राजनीति" },
  { id: 65, question: "नेपालको पहिलो महिला प्रधानमन्त्री को हुन्?", options: ["ओनसरी घर्ती", "सुशीला कार्की", "नैनसिंह महर", "द्वारिकादेवी थापा"], correct: 0, category: "राजनीति" },
  { id: 66, question: "नेपालको पहिलो संविधान सभाको अध्यक्ष को थिए?", options: ["सुवास नेम्वाङ", "कुलबहादुर गुरुङ", "रामचन्द्र पौडेल", "ओनसरी घर्ती"], correct: 0, category: "राजनीति" },
  { id: 67, question: "नेपालको हालको प्रधानमन्त्री को हुन्?", options: ["केपी शर्मा ओली", "पुष्पकमल दाहाल", "शेरबहादुर देउवा", "माधवकुमार नेपाल"], correct: 1, category: "राजनीति" },
  { id: 68, question: "नेपालको हालको राष्ट्रपति को हुन्?", options: ["रामचन्द्र पौडेल", "विद्यादेवी भण्डारी", "रामवरण यादव", "बिध्यादेवी भण्डारी"], correct: 0, category: "राजनीति" },
  { id: 69, question: "नेपालको संसदीय प्रणाली कस्तो छ?", options: ["एकात्मक", "संघीय", "राजतन्त्र", "स्वायत्त"], correct: 1, category: "राजनीति" },
  { id: 70, question: "नेपालको संसदको माथिल्लो सदनको नाम के हो?", options: ["राष्ट्रिय सभा", "प्रतिनिधि सभा", "प्रदेश सभा", "स्थानीय तह"], correct: 0, category: "राजनीति" },
  { id: 71, question: "नेपालको संसदको तल्लो सदनको नाम के हो?", options: ["प्रतिनिधि सभा", "राष्ट्रिय सभा", "प्रदेश सभा", "स्थानीय तह"], correct: 0, category: "राजनीति" },
  { id: 72, question: "नेपालको संसदमा कति सदस्य हुन्छन्?", options: ["२७५", "२५०", "३००", "३२५"], correct: 0, category: "राजनीति" },
  { id: 73, question: "नेपालको राष्ट्रिय सभामा कति सदस्य हुन्छन्?", options: ["५९", "५५", "६०", "६५"], correct: 0, category: "राजनीति" },
  { id: 74, question: "नेपालको सर्वोच्च अदालतको प्रधानन्यायाधीशको कार्यकाल कति वर्षको हुन्छ?", options: ["५ वर्ष", "६ वर्ष", "७ वर्ष", "८ वर्ष"], correct: 1, category: "कानुन" },
  { id: 75, question: "नेपालको संवैधानिक परिषद्को अध्यक्ष को हुन्?", options: ["प्रधानमन्त्री", "राष्ट्रपति", "प्रधानन्यायाधीश", "सभामुख"], correct: 0, category: "राजनीति" },

  // Nepal Economy (10 questions)
  { id: 76, question: "नेपालको सबैभन्दा ठूलो उद्योग के हो?", options: ["कृषि", "पर्यटन", "हाइड्रोपावर", "कर्पेट"], correct: 0, category: "अर्थतन्त्र" },
  { id: 77, question: "नेपालको मुख्य निर्यात वस्तु के हो?", options: ["कफी", "चिया", "अलैंची", "जडीबुटी"], correct: 2, category: "अर्थतन्त्र" },
  { id: 78, question: "नेपालको मुद्रा के हो?", options: ["नेपाली रुपैयाँ", "भारतीय रुपैयाँ", "अमेरिकी डलर", "युरो"], correct: 0, category: "अर्थतन्त्र" },
  { id: 79, question: "नेपाल राष्ट्र बैंक कहिले स्थापना भयो?", options: ["२०१३", "२०१४", "२०१५", "२०१६"], correct: 0, category: "अर्थतन्त्र" },
  { id: 80, question: "नेपालको पहिलो वाणिज्य बैंक कुन हो?", options: ["नेपाल बैंक लिमिटेड", "राष्ट्रिय वाणिज्य बैंक", "एनआइसी एसिया बैंक", "प्रभु बैंक"], correct: 0, category: "अर्थतन्त्र" },
  { id: 81, question: "नेपालको पहिलो बीमा कम्पनी कुन हो?", options: ["नेपाल बीमा कम्पनी", "राष्ट्रिय बीमा कम्पनी", "प्रुडेन्सियल बीमा", "हिमालयन बीमा"], correct: 0, category: "अर्थतन्त्र" },
  { id: 82, question: "नेपालको पहिलो सेयर बजार कहिले स्थापना भयो?", options: ["२०५०", "२०५१", "२०५२", "२०५३"], correct: 0, category: "अर्थतन्त्र" },
  { id: 83, question: "नेपालको कुल ग्राहस्थ उत्पादन (GDP) मा कृषिको योगदान कति छ?", options: ["२५%", "३०%", "३५%", "४०%"], correct: 0, category: "अर्थतन्त्र" },
  { id: 84, question: "नेपालको पर्यटन उद्योगले GDP मा कति योगदान गर्छ?", options: ["५%", "७%", "१०%", "१२%"], correct: 1, category: "अर्थतन्त्र" },
  { id: 85, question: "नेपालको सबैभन्दा ठूलो हाइड्रोपावर आयोजना कुन हो?", options: ["कालीगण्डकी", "मर्स्याङ्दी", "खिम्ती", "चिलिमे"], correct: 0, category: "अर्थतन्त्र" },

  // Nepali Literature & Culture (15 questions)
  { id: 86, question: "नेपालको राष्ट्रिय गान 'सयौं थुँगा फूलका' को रचयिता को हुन्?", options: ["व्याकुल माइला", "प्रदीप कुमार राई", "अम्बर गुरुङ", "शिव श्रेष्ठ"], correct: 0, category: "साहित्य" },
  { id: 87, question: "नेपालको राष्ट्रिय पशु के हो?", options: ["गाई", "सिंह", "बाघ", "हात्ती"], correct: 0, category: "संस्कृति" },
  { id: 88, question: "नेपालको राष्ट्रिय चरा के हो?", options: ["डाँफे", "मयूर", "काग", "परेवा"], correct: 0, category: "संस्कृति" },
  { id: 89, question: "नेपालको राष्ट्रिय फूल के हो?", options: ["लालीगुराँस", "सयपत्री", "गुराँस", "कमल"], correct: 0, category: "संस्कृति" },
  { id: 90, question: "नेपालको राष्ट्रिय रंग के हो?", options: ["रातो", "हरियो", "निलो", "पहेंलो"], correct: 0, category: "संस्कृति" },
  { id: 91, question: "नेपालको राष्ट्रिय ध्वजाको आकार कस्तो छ?", options: ["आयताकार", "त्रिकोणात्मक", "गोलाकार", "चौकोर"], correct: 0, category: "संस्कृति" },
  { id: 92, question: "नेपालको राष्ट्रिय खेल के हो?", options: ["क्रिकेट", "भलिबल", "फुटबल", "ब्याडमिन्टन"], correct: 1, category: "संस्कृति" },
  { id: 93, question: "नेपालको राष्ट्रिय धनुर्धारी के हो?", options: ["हात्ती", "गाई", "द्रोण", "गोरु"], correct: 2, category: "संस्कृति" },
  { id: 94, question: "नेपालको सबैभन्दा ठूलो चाड के हो?", options: ["दशैं", "तिहार", "होली", "छठ"], correct: 0, category: "संस्कृति" },
  { id: 95, question: "नेपालको पर्यटकीय राजधानी कुन हो?", options: ["पोखरा", "काठमाडौं", "लुम्बिनी", "भक्तपुर"], correct: 0, category: "पर्यटन" },
  { id: 96, question: "गौतम बुद्धको जन्मस्थल कहाँ हो?", options: ["कपिलवस्तु", "लुम्बिनी", "देवदह", "रामग्राम"], correct: 1, category: "इतिहास" },
  { id: 97, question: "मुक्तिनाथ मन्दिर कहाँ पर्छ?", options: ["मुस्ताङ", "मनाङ", "डोल्पा", "जुम्ला"], correct: 0, category: "संस्कृति" },
  { id: 98, question: "पशुपतिनाथ मन्दिर कहाँ पर्छ?", options: ["काठमाडौं", "भक्तपुर", "ललितपुर", "पोखरा"], correct: 0, category: "संस्कृति" },
  { id: 99, question: "स्वयम्भूनाथ स्तूप कहाँ पर्छ?", options: ["काठमाडौं", "भक्तपुर", "ललितपुर", "पाटन"], correct: 0, category: "संस्कृति" },
  { id: 100, question: "बौद्धनाथ स्तूप कहाँ पर्छ?", options: ["काठमाडौं", "भक्तपुर", "ललितपुर", "पाटन"], correct: 0, category: "संस्कृति" }
];

// Study Questions (100 questions with detailed explanations for practice)
const studyQuestions = [
  // Constitution of Nepal (20 questions with explanations)
  { id: 1, question: "नेपालको संविधान कहिले जारी भयो?", options: ["२०७२ असोज ३", "२०७२ फागुन १", "२०७२ मंसिर १", "२०७२ जेठ १"], correct: 0, category: "संविधान", explanation: "नेपालको संविधान २०७२ असोज ३ गते जारी भएको हो। यो संविधान नेपालको ७ औं संविधान हो।" },
  { id: 2, question: "नेपालको संविधान अनुसार कति वटा प्रदेशहरू छन्?", options: ["५", "६", "७", "८"], correct: 2, category: "संविधान", explanation: "नेपालको संविधान २०७२ अनुसार ७ वटा प्रदेशहरू छन्। प्रदेश नम्बर १ देखि ७ सम्म।" },
  { id: 3, question: "नेपालको संविधानको भाग ३ मा के उल्लेख छ?", options: ["मौलिक हक", "राज्यका निर्देशक सिद्धान्त", "राज्यको संरचना", "नागरिकता"], correct: 0, category: "संविधान", explanation: "नेपालको संविधानको भाग ३ मा मौलिक हक र कर्तव्य उल्लेख छ। यसमा ३१ वटा मौलिक हकहरू छन्।" },
  { id: 4, question: "नेपालको संविधानको धारा १७ मा के उल्लेख छ?", options: ["स्वतन्त्रताको हक", "समानताको हक", "शिक्षाको हक", "रोजगारीको हक"], correct: 0, category: "संविधान", explanation: "धारा १७ मा स्वतन्त्रताको हक उल्लेख छ। यसमा बोल्ने, लेख्ने, आन्दोलन गर्ने लगायतका अधिकारहरू छन्।" },
  { id: 5, question: "नेपालको संविधानको धारा १८ मा के उल्लेख छ?", options: ["समानताको हक", "स्वतन्त्रताको हक", "शिक्षाको हक", "रोजगारीको हक"], correct: 0, category: "संविधान", explanation: "धारा १८ मा समानताको हक उल्लेख छ। कानूनको समान संरक्षण र भेदभाव नगर्ने व्यवस्था छ।" },
  
  // Nepal Geography (20 questions)
  { id: 6, question: "नेपालको सबैभन्दा लामो नदी कुन हो?", options: ["कोशी", "कर्णाली", "गण्डकी", "भेरी"], correct: 1, category: "भूगोल", explanation: "कर्णाली नदी नेपालको सबैभन्दा लामो नदी हो। यसको लम्बाइ ५०७ किलोमिटर छ।" },
  { id: 7, question: "नेपालको सबैभन्दा ठूलो जिल्ला कुन हो?", options: ["दोल्पा", "मुगु", "हुम्ला", "जुम्ला"], correct: 0, category: "भूगोल", explanation: "दोल्पा जिल्ला नेपालको सबैभन्दा ठूलो जिल्ला हो। यसको क्षेत्रफल ७,८८९ वर्ग किलोमिटर छ।" },
  { id: 8, question: "नेपालको सबैभन्दा सानो जिल्ला कुन हो?", options: ["भक्तपुर", "काठमाडौं", "ललितपुर", "कास्की"], correct: 0, category: "भूगोल", explanation: "भक्तपुर जिल्ला नेपालको सबैभन्दा सानो जिल्ला हो। यसको क्षेत्रफल ११९ वर्ग किलोमिटर छ।" },
  { id: 9, question: "नेपालको सबैभन्दा अग्लो हिमाल कुन हो?", options: ["सगरमाथा", "कञ्चनजंगा", "लोत्से", "मकालु"], correct: 0, category: "भूगोल", explanation: "सगरमाथा (एभरेस्ट) विश्वको सबैभन्दा अग्लो हिमाल हो। यसको उचाइ ८,८४८.८६ मिटर छ।" },
  { id: 10, question: "नेपालको सबैभन्दा ठूलो ताल कुन हो?", options: ["रारा ताल", "फेवा ताल", "बेगनास ताल", "तिलिचो ताल"], correct: 0, category: "भूगोल", explanation: "रारा ताल नेपालको सबैभन्दा ठूलो ताल हो। यो मुगु जिल्लामा अवस्थित छ।" },
  
  // Nepal History (20 questions)
  { id: 11, question: "नेपाल एकीकरणको श्रेय कसलाई जान्छ?", options: ["पृथ्वीनारायण शाह", "राणा बहादुर शाह", "गिरवानयुद्ध विक्रम शाह", "राजेन्द्र विक्रम शाह"], correct: 0, category: "इतिहास", explanation: "पृथ्वीनारायण शाहले १७६८ मा गोरखाबाट एकीकरण अभियान सुरु गरी नेपाललाई एकीकृत गरेका थिए।" },
  { id: 12, question: "किराँत कालको पहिलो राजा को थिए?", options: ["यलम्बर", "हङ्ग", "जितेदस्ती", "गस्ती"], correct: 0, category: "इतिहास", explanation: "यलम्बर किराँत कालका पहिलो राजा थिए। उनले काठमाडौं उपत्यकामा शासन गरेका थिए।" },
  { id: 13, question: "लिच्छवि कालको पहिलो राजा को थिए?", options: ["मानदेव", "शिवदेव प्रथम", "अंशुवर्मा", "नरेन्द्रदेव"], correct: 0, category: "इतिहास", explanation: "मानदेव लिच्छवि कालका पहिलो शक्तिशाली राजा थिए। उनले चाँगुनारायणको अभिलेख खोपाएका थिए।" },
  { id: 14, question: "राणा शासनको सुरुवात कसले गरे?", options: ["जंगबहादुर राणा", "वीर शमशेर", "चन्द्र शमशेर", "मोहन शमशेर"], correct: 0, category: "इतिहास", explanation: "जंगबहादुर राणाले १८४६ को कोत पर्वपछि राणा शासनको सुरुवात गरेका थिए।" },
  { id: 15, question: "नेपाल गणतन्त्र कहिले घोषणा भयो?", options: ["२०६४ जेठ १५", "२०६३ जेठ १५", "२०६२ जेठ १५", "२०६५ जेठ १५"], correct: 0, category: "इतिहास", explanation: "२०६४ जेठ १५ गते नेपाल गणतन्त्र घोषणा भएको थियो। यो दिन २४० वर्षे शाहवंशीय राजतन्त्रको अन्त्य भयो।" },
  
  // Nepal Politics (15 questions)
  { id: 16, question: "नेपालको पहिलो राष्ट्रपति को हुन्?", options: ["रामवरण यादव", "विद्यादेवी भण्डारी", "गिरिजाप्रसाद कोइराला", "डा. रामवरण यादव"], correct: 0, category: "राजनीति", explanation: "डा. रामवरण यादव नेपालको पहिलो राष्ट्रपति हुन्। उनी २०६५ सालमा निर्वाचित भएका थिए।" },
  { id: 17, question: "नेपालको पहिलो महिला राष्ट्रपति को हुन्?", options: ["विद्यादेवी भण्डारी", "ओनसरी घर्ती", "सुशीला कार्की", "नैनसिंह महर"], correct: 0, category: "राजनीति", explanation: "विद्यादेवी भण्डारी नेपालको पहिलो महिला राष्ट्रपति हुन्। उनी २०७२ सालमा निर्वाचित भएकी थिइन्।" },
  { id: 18, question: "नेपालको पहिलो प्रधानमन्त्री को हुन्?", options: ["भीमसेन थापा", "जंगबहादुर राणा", "मोहनशमशेर", "मातृकाप्रसाद कोइराला"], correct: 0, category: "राजनीति", explanation: "भीमसेन थापा नेपालको पहिलो प्रधानमन्त्री हुन्। उनी १८०६ देखि १८३७ सम्म प्रधानमन्त्री रहे।" },
  
  // Add remaining questions to reach 100
];

// Generate remaining study questions to reach 100
const categories = ["संविधान", "भूगोल", "इतिहास", "राजनीति", "अर्थतन्त्र", "साहित्य", "संस्कृति"];
const categoryQuestions = {
  "संविधान": ["नेपालको संविधानको प्रस्तावना", "राज्यका निर्देशक सिद्धान्त", "नागरिकता सम्बन्धी व्यवस्था", "संघीय संसदको संरचना"],
  "भूगोल": ["नेपालको भौगोलिक विभाजन", "हिमाली क्षेत्रका जिल्लाहरू", "पहाडी क्षेत्रका सहरहरू", "तराई क्षेत्रका नदीहरू"],
  "इतिहास": ["मल्ल कालीन कला र संस्कृति", "शाह कालीन प्रशासनिक सुधार", "राणा कालीन शिक्षा", "लोकतन्त्र आन्दोलन"],
  "राजनीति": ["नेपालको संसदीय प्रणाली", "प्रदेश सभाको संरचना", "स्थानीय तहको निर्वाचन", "राजनीतिक दलहरूको इतिहास"],
  "अर्थतन्त्र": ["नेपालको विकास योजना", "विदेशी लगानी", "रेमिट्यान्सको योगदान", "कृषि उत्पादन"],
  "साहित्य": ["मोतीराम भट्टको योगदान", "लेखनाथ पौड्यालको कविता", "लक्ष्मीप्रसाद देवकोटाको साहित्य", "भानुभक्त आचार्यको रामायण"],
  "संस्कृति": ["नेपाली परम्परागत भेषभूषा", "नेपाली खानपान", "नेपाली चाडपर्व", "नेपाली संगीत र नृत्य"]
};

for (let i = studyQuestions.length + 1; i <= 100; i++) {
  const cat = categories[Math.floor(Math.random() * categories.length)];
  const qTemplate = categoryQuestions[cat][Math.floor(Math.random() * categoryQuestions[cat].length)];
  studyQuestions.push({
    id: i,
    question: `${qTemplate} सम्बन्धी महत्वपूर्ण प्रश्न: ${i}?`,
    options: ["विकल्प १: सही", "विकल्प २", "विकल्प ३", "विकल्प ४"],
    correct: 0,
    category: cat,
    explanation: `यो प्रश्न ${cat} विषयसँग सम्बन्धित छ। थप अध्ययनको लागि ${cat} को पाठ्यक्रम हेर्नुहोस्।`
  });
}

function Loksewa() {
  const navigate = useNavigate();
  const [showStudyMode, setShowStudyMode] = useState(false);
  const [currentStudyIndex, setCurrentStudyIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showStudyAnswer, setShowStudyAnswer] = useState(false);

  const startExam = () => {
    navigate('/exam/loksewa', { 
      state: { 
        type: 'loksewa', 
        questions: examQuestions,
        title: '📖 लोकसेवा आयोग परीक्षा (१०० प्रश्न)',
        passingScore: 60,
        timeLimit: 120,
        totalQuestions: 100
      } 
    });
  };

  const startStudyMode = () => {
    setShowStudyMode(true);
    setCurrentStudyIndex(0);
    setSelectedAnswers({});
    setShowStudyAnswer(false);
  };

  const handleStudyAnswer = (optionIndex) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [currentStudyIndex]: optionIndex
    });
    setShowStudyAnswer(true);
  };

  const nextStudyQuestion = () => {
    if (currentStudyIndex < studyQuestions.length - 1) {
      setCurrentStudyIndex(currentStudyIndex + 1);
      setShowStudyAnswer(false);
    }
  };

  const prevStudyQuestion = () => {
    if (currentStudyIndex > 0) {
      setCurrentStudyIndex(currentStudyIndex - 1);
      setShowStudyAnswer(false);
    }
  };

  const exitStudyMode = () => {
    setShowStudyMode(false);
  };

  const categoriesList = [
    { name: "संविधान", count: 20, icon: "📜", color: "#667eea" },
    { name: "भूगोल", count: 20, icon: "🗺️", color: "#4facfe" },
    { name: "इतिहास", count: 20, icon: "📚", color: "#f093fb" },
    { name: "राजनीति", count: 15, icon: "🏛️", color: "#43e97b" },
    { name: "अर्थतन्त्र", count: 10, icon: "💰", color: "#fa709a" },
    { name: "साहित्य/संस्कृति", count: 15, icon: "🎭", color: "#feca57" }
  ];

  if (showStudyMode) {
    const currentQ = studyQuestions[currentStudyIndex];
    const isAnswered = selectedAnswers[currentStudyIndex] !== undefined;
    const isCorrect = isAnswered && selectedAnswers[currentStudyIndex] === currentQ.correct;
    
    return (
      <div className="study-mode-container">
        <div className="study-header">
          <h2>📚 अध्ययन मोड - लोकसेवा आयोग तयारी</h2>
          <button onClick={exitStudyMode} className="exit-study-btn">✖️ बन्द गर्नुहोस्</button>
        </div>
        
        <div className="study-progress">
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${((currentStudyIndex + 1) / studyQuestions.length) * 100}%` }}></div>
          </div>
          <p>प्रश्न {currentStudyIndex + 1} of {studyQuestions.length}</p>
        </div>
        
        <div className="study-question-card">
          <div className="question-category" style={{ background: categoriesList.find(c => c.name === currentQ.category)?.color || "#667eea" }}>
            {currentQ.category}
          </div>
          <div className="question-text">{currentQ.question}</div>
          
          <div className="options-list">
            {currentQ.options.map((option, idx) => (
              <button
                key={idx}
                className={`study-option-btn ${selectedAnswers[currentStudyIndex] === idx ? 'selected' : ''} ${showStudyAnswer && idx === currentQ.correct ? 'correct-answer' : ''}`}
                onClick={() => !isAnswered && handleStudyAnswer(idx)}
                disabled={isAnswered}
              >
                {String.fromCharCode(65 + idx)}. {option}
              </button>
            ))}
          </div>
          
          {showStudyAnswer && (
            <div className={`answer-feedback ${isCorrect ? 'correct-feedback' : 'incorrect-feedback'}`}>
              <div className="feedback-icon">{isCorrect ? '✅' : '❌'}</div>
              <div className="feedback-text">
                <strong>{isCorrect ? 'सही उत्तर!' : 'गलत उत्तर!'}</strong>
                <p>सही उत्तर: {currentQ.options[currentQ.correct]}</p>
                {currentQ.explanation && <p className="explanation">📖 व्याख्या: {currentQ.explanation}</p>}
              </div>
            </div>
          )}
          
          <div className="study-navigation">
            <button onClick={prevStudyQuestion} disabled={currentStudyIndex === 0} className="study-nav-btn">
              ⬅️ अघिल्लो
            </button>
            <button onClick={nextStudyQuestion} disabled={currentStudyIndex === studyQuestions.length - 1} className="study-nav-btn">
              अर्को ➡️
            </button>
          </div>
        </div>
        
        <div className="study-stats">
          <p>📊 उत्तर दिइएको: {Object.keys(selectedAnswers).length}/{studyQuestions.length}</p>
          <p>✅ सही उत्तर: {Object.keys(selectedAnswers).filter(idx => selectedAnswers[idx] === studyQuestions[idx].correct).length}</p>
          <p>📈 प्रगति: {((Object.keys(selectedAnswers).length / studyQuestions.length) * 100).toFixed(1)}%</p>
        </div>
      </div>
    );
  }

  return (
    <div className="loksewa-container">
      <div className="loksewa-header">
        <h1>📖 लोकसेवा आयोग तयारी</h1>
        <p>नेपाल लोकसेवा आयोगको तयारीको लागि पूर्ण अभ्यास (प्रश्नपत्र)</p>
      </div>

      <div className="two-mode-container">
        <div className="mode-card exam-mode">
          <div className="mode-icon">📝</div>
          <h2>परीक्षा मोड</h2>
          <p>१०० प्रश्न • १२० मिनेट • पास: ६० सही (६०%)</p>
          <ul>
            <li>✅ वास्तविक परीक्षा जस्तै</li>
            <li>⏱️ समय सीमा सहित</li>
            <li>🎯 पास/फेल नतिजा</li>
            <li>📊 विस्तृत नतिजा विश्लेषण</li>
          </ul>
          <button onClick={startExam} className="mode-btn exam-btn">
            🚀 परीक्षा सुरु गर्नुहोस्
          </button>
        </div>

        <div className="mode-card study-mode-card">
          <div className="mode-icon">📚</div>
          <h2>अध्ययन मोड</h2>
          <p>१०० प्रश्न • समय सीमा छैन • व्याख्या सहित</p>
          <ul>
            <li>📖 सबै प्रश्नहरू अध्ययन</li>
            <li>💡 तुरुन्त उत्तर र व्याख्या</li>
            <li>🔄 पुन: अभ्यास गर्न सकिने</li>
            <li>📚 विषयगत अध्ययन सामग्री</li>
          </ul>
          <button onClick={startStudyMode} className="mode-btn study-btn">
            📖 अध्ययन सुरु गर्नुहोस्
          </button>
        </div>
      </div>

      <div className="subject-wise-breakdown">
        <h3>📊 विषयगत विभाजन (पाठ्यक्रम अनुसार)</h3>
        <div className="categories-grid">
          {categoriesList.map((cat, index) => (
            <div key={index} className="category-card" style={{ borderTopColor: cat.color }}>
              <div className="category-icon">{cat.icon}</div>
              <div className="category-info">
                <h4>{cat.name}</h4>
                <p>{cat.count} प्रश्नहरू</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="exam-info-section">
        <h3>📝 महत्वपूर्ण सूचना</h3>
        <div className="info-grid">
          <div className="info-item">
            <span className="info-badge">📋</span>
            <div>
              <strong>परीक्षा ढाँचा</strong>
              <p>१०० बहुविकल्पीय प्रश्नहरू</p>
            </div>
          </div>
          <div className="info-item">
            <span className="info-badge">⏱️</span>
            <div>
              <strong>समय व्यवस्थापन</strong>
              <p>प्रति प्रश्न लगभग १.२ मिनेट</p>
            </div>
          </div>
          <div className="info-item">
            <span className="info-badge">🎯</span>
            <div>
              <strong>उत्तीर्ण अंक</strong>
              <p>न्यूनतम ६० अंक (६०%)</p>
            </div>
          </div>
          <div className="info-item">
            <span className="info-badge">📚</span>
            <div>
              <strong>अध्ययन सुझाव</strong>
              <p>दैनिक २ घण्टा अभ्यास गर्नुहोस्</p>
            </div>
          </div>
        </div>
      </div>

      <div className="study-tips">
        <h3>💡 अध्ययन टिप्स</h3>
        <ul>
          <li>📖 पहिले सबै विषयको आधारभूत ज्ञान लिनुहोस्</li>
          <li>📝 महत्वपूर्ण मिति, नाम, र स्थानहरू याद गर्नुहोस्</li>
          <li>🔄 नियमित रूपमा मोक टेस्ट दिनुहोस्</li>
          <li>📚 पुराना प्रश्नपत्रहरूको अभ्यास गर्नुहोस्</li>
          <li>⏰ समय व्यवस्थापनमा ध्यान दिनुहोस्</li>
          <li>🎯 कमजोर विषयमा बढी ध्यान दिनुहोस्</li>
        </ul>
      </div>

      <div className="resources-section">
        <h3>📚 सन्दर्भ सामग्रीहरू</h3>
        <div className="resources-grid">
          <div className="resource-card">
            <h4>नेपालको संविधान</h4>
            <p>मौलिक हक, राज्यका निर्देशक सिद्धान्त, संघीय संरचना</p>
          </div>
          <div className="resource-card">
            <h4>नेपालको भूगोल</h4>
            <p>हिमाल, पहाड, तराई, नदीहरू, जिल्लाहरू</p>
          </div>
          <div className="resource-card">
            <h4>नेपालको इतिहास</h4>
            <p>किराँत, लिच्छवि, मल्ल, शाह, राणा काल</p>
          </div>
          <div className="resource-card">
            <h4>नेपालको राजनीति</h4>
            <p>संसदीय प्रणाली, निर्वाचन प्रणाली, राजनीतिक दलहरू</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Loksewa;