import type { Prayer } from '@/lib/types';
import { MES_DE_MARIA_REFLECTION_ID } from '@/lib/mes-de-maria';

export const mesdeMaria: Prayer = {
  id: 'mes-de-maria',
  title: 'Mes de María',
  categoryId: 'plan-de-vida',
  isDaySpecific: true,
  prayers: [
    {
      id: 'oracion-mes-de-maria-inicial',
      title: 'Oración Inicial',
      categoryId: 'plan-de-vida',
      imageUrl: '/images/immaculate-conception.jpeg',
      content: `¡Oh, María! Durante el bello mes que te está consagrado, todo resuena con tu nombre y alabanza. Tu santuario resplandece con nuevo brillo y nuestras manos te han elevado un trono de gracia y de amor, desde donde presides nuestras fiestas y escuchas nuestras oraciones y votos.

Para honrarte, hemos esparcido frescas flores a tus pies y adornado tu frente con guirnaldas y coronas. Mas no te das por satisfecha con estos homenajes, ¡oh, María! Hay flores cuya frescura y lozanía jamás pasan y coronas que no se marchitan. Estas son las que tú esperas de tus hijos, porque el más hermoso adorno de una madre es la piedad de sus hijos y la más bella corona que pueden poner a sus pies es la de sus virtudes.

Sí, los lirios que tú nos pides son la inocencia de nuestros corazones. Nos esforzaremos, pues, durante el curso de este mes consagrado a tu gloria, ¡oh, Virgen Santa!, en conservar nuestras almas puras y sin mancha y en separar de nuestros pensamientos, deseos y miradas aun la sombra misma del mal.

La rosa, cuyo brillo agrada a tus ojos, es la caridad, el amor a Dios y a nuestros hermanos. Nos amaremos, pues, los unos a los otros como hijos de una misma familia cuya madre eres, viviendo todos en la dulzura de una concordia fraternal.

En este mes bendito, procuraremos cultivar en nuestros corazones la humildad, modesta flor que te es tan querida, y con tu auxilio llegaremos a ser puros, humildes, caritativos, pacientes y esperanzados.

¡Oh, María! Haz producir en el fondo de nuestros corazones todas estas amables virtudes. Que ellas broten, florezcan y den al fin frutos de gracia, para poder ser algún día dignos hijos de la más santa y de la mejor de las madres. Amén.`
    },
    {
      id: MES_DE_MARIA_REFLECTION_ID,
      title: 'Pequeña reflexión',
      categoryId: 'plan-de-vida',
      imageUrl: '/images/immaculate-conception.jpeg',
    },
    {
      id: 'oracion-mes-de-maria-final',
      title: 'Oración Final',
      categoryId: 'plan-de-vida',
      imageUrl: '/images/immaculate-conception.jpeg',
      content: `¡Oh, María, Madre de Jesús, nuestro Salvador, y nuestra buena Madre! Venimos a ofrecerte, con estos obsequios que colocamos a tus pies, nuestros corazones deseosos de agradarte, y a solicitar de tu bondad un nuevo ardor en tu santo servicio.

Dígnate presentarnos a tu divino Hijo para que, en vista de sus méritos y a nombre de su santa Madre, dirija nuestros pasos por el sendero de la virtud. Que haga lucir con nuevo esplendor la luz de la fe sobre los infortunados pueblos que gimen desde hace tanto tiempo en las tinieblas del error, para que vuelvan hacia él. Que cambie tantos corazones rebeldes, cuya penitencia regocijará su corazón y el tuyo.

Que convierta a los enemigos de su Iglesia y que, en fin, encienda por todas partes el fuego de su ardiente caridad. Que nos colme de alegría en medio de las tribulaciones de esta vida y de esperanza para el porvenir. Amén.`
    }
  ],
};
