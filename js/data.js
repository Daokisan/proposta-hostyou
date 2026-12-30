const A='assets/images/';
export const photo=(name)=>A+name+'.webp';
export const destinations=[
 {id:'urubici',name:'Urubici',region:['Serra Catarinense','Santa Catarina Highlands','Sierra de Santa Catarina'],photo:'serra',coords:[-28.016,-49.592]},
 {id:'praia-do-rosa',name:'Praia do Rosa',region:['Imbituba, SC','Imbituba, SC','Imbituba, SC'],photo:'coast3',coords:[-28.126,-48.646]},
 {id:'garopaba',name:'Garopaba',region:['Litoral Catarinense','Santa Catarina Coast','Costa de Santa Catarina'],photo:'coast4',coords:[-28.025,-48.622]},
 {id:'florianopolis',name:'Florianópolis',region:['Ilha de Santa Catarina','Santa Catarina Island','Isla de Santa Catarina'],photo:'coast2',coords:[-27.597,-48.549]}
];
export const types=[
 {id:'cabana',icon:'tent-tree',name:['Cabanas','Cabins','Cabañas']},
 {id:'chale',icon:'house',name:['Chalés','Chalets','Chalés']},
 {id:'casa',icon:'waves',name:['Casas de praia','Beach houses','Casas de playa']},
 {id:'villa',icon:'palmtree',name:['Villas','Villas','Villas']},
 {id:'romantico',icon:'heart',name:['Para casal','For couples','Para parejas']}
];
export const amenities={
 wifi:['wifi','Wi-Fi','Wi-Fi','Wi-Fi'], kitchen:['cooking-pot','Cozinha equipada','Equipped kitchen','Cocina equipada'],
 parking:['car-front','Estacionamento','Parking','Estacionamiento'], view:['mountain-snow','Vista panorâmica','Panoramic view','Vista panorámica'],
 bath:['bath','Banheira','Bathtub','Bañera'], fireplace:['flame','Lareira','Fireplace','Chimenea'],
 pool:['waves','Piscina','Pool','Piscina'], ac:['snowflake','Ar-condicionado','Air conditioning','Aire acondicionado'],
 pet:['paw-print','Aceita pets','Pet-friendly','Admite mascotas'], deck:['armchair','Área externa','Outdoor area','Área exterior']
};
const p=(id,name,dest,type,price,guests,beds,baths,photos,amen,score,featured,coords,desc)=>({id,name,dest,type,price,guests,beds,baths,photos,amen,score,featured,coords,desc,fee:price>=800?180:90,minNights:2,checkIn:'15:00',checkInEnd:'22:00',checkOut:'11:00',demo:true});
export const properties=[
 p('refugio-araucarias','Refúgio das Araucárias','urubici','cabana',685,2,1,1,['cabin8','bed4','bath','cabin3','cabin1'],['wifi','kitchen','parking','view','bath','fireplace','deck'],4.97,true,[-28.042,-49.56],['Um refúgio de madeira entre a vegetação da serra, pensado para desacelerar. Aproveite o silêncio, o calor da lareira e a vista da natureza em uma estadia intimista.','A timber retreat amid the highlands, made for slowing down. Enjoy the silence, the warmth of the fireplace and nature views.','Un refugio de madera en plena sierra, diseñado para desacelerar. Disfruta del silencio, la chimenea y las vistas a la naturaleza.']),
 p('villa-horizonte','Villa Horizonte','praia-do-rosa','villa',1190,6,3,3,['villa2','villa1','villa3','coast2','beachhouse'],['wifi','kitchen','pool','ac','parking','deck'],4.94,true,[-28.119,-48.656],['Dias tranquilos junto à piscina, ambientes abertos e espaço para compartilhar bons momentos perto do litoral.','Quiet days by the pool, open spaces and room to share good moments near the coast.','Días tranquilos junto a la piscina y espacios abiertos cerca de la costa.']),
 p('chale-nuvens','Chalé Entre Nuvens','urubici','chale',549,4,2,1,['cabin2','bed1','bath2','cabin5','serra'],['wifi','kitchen','view','fireplace','parking','pet'],4.91,true,[-28.08,-49.61],['Um chalé aconchegante para contemplar as montanhas e aproveitar o clima da serra com quem você ama.','A cosy chalet for mountain views and time with the people you love.','Un chalé acogedor para contemplar las montañas con quienes amas.']),
 p('casa-brisa','Casa Brisa do Mar','garopaba','casa',890,5,3,2,['beachhouse','coast2','villa1','coast3','villa2'],['wifi','kitchen','ac','deck','parking'],4.89,true,[-28.036,-48.637],['O litoral é um convite para dias sem pressa. Uma casa para reunir a família e viver a praia no seu ritmo.','The coast invites unhurried days. A home to bring family together and enjoy the beach at your own pace.','La costa invita a días sin prisa. Una casa para reunir a la familia y disfrutar de la playa.']),
 p('cabana-lume','Cabana Lume','urubici','cabana',595,2,1,1,['cabin6','bed3','bath','cabin7','cabin5'],['wifi','kitchen','bath','fireplace','deck','parking'],4.96,false,[-27.994,-49.597],['Madeira, luz suave e momentos de tranquilidade. Uma pequena pausa perto das paisagens da serra.','Timber, soft light and quiet moments. A little pause near the highland scenery.','Madera, luz suave y momentos de tranquilidad en la sierra.']),
 p('villa-palmeiras','Villa das Palmeiras','florianopolis','villa',1350,8,4,3,['villa1','villa2','villa3','coast2','coast4'],['wifi','kitchen','pool','ac','parking','deck','pet'],4.95,false,[-27.595,-48.54],['Uma estadia com espaços amplos, piscina e áreas de convivência para celebrar a chegada das férias.','Spacious rooms, a pool and shared areas to celebrate the holidays.','Espacios amplios, piscina y áreas de convivencia para celebrar las vacaciones.']),
 p('chale-mata','Chalé da Mata','urubici','chale',495,2,1,1,['cabin4','bed5','bed2','bath2','cabin1'],['wifi','kitchen','parking','view','pet','deck'],4.88,false,[-28.027,-49.635],['Uma casa acolhedora em meio ao verde, ideal para quem busca contato com a natureza.','A welcoming home surrounded by greenery for a nature escape.','Una casa acogedora entre el verde, ideal para conectar con la naturaleza.']),
 p('refugio-rosa','Refúgio do Rosa','praia-do-rosa','chale',625,4,2,1,['cabin7','bed4','cabin6','coast3','bath'],['wifi','kitchen','parking','ac','deck','pet'],4.92,false,[-28.136,-48.65],['Entre a vegetação e o litoral, uma estadia leve para aproveitar o dia e descansar à noite.','Between greenery and the coast, a relaxed stay for sunny days and restful nights.','Entre la vegetación y la costa, una estadía tranquila para disfrutar y descansar.'])
];
export const experiences=[
 {photo:'breakfast',title:['Café da manhã especial','A special breakfast','Desayuno especial'],desc:['Comece o dia sem pressa.','Start the day slowly.','Empieza el día sin prisa.']},
 {photo:'horse',title:['Cavalgada pela serra','Highland horseback rides','Cabalgata por la sierra'],desc:['Descubra novos caminhos.','Discover new paths.','Descubre nuevos caminos.']},
 {photo:'couple',title:['Momentos a dois','Moments for two','Momentos para dos'],desc:['Crie suas próprias memórias.','Make your own memories.','Crea tus propios recuerdos.']}
];
export const galleryLabels=[['Exterior','Exterior','Exterior'],['Ambiente','Interior','Interior'],['Detalhes','Details','Detalles'],['Área externa','Outdoor area','Área exterior'],['Entorno','Surroundings','Alrededores']];
