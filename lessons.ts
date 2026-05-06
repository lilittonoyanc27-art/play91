/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Lesson, ExerciseType } from './types';

export const LLEVAR_TRAER_LESSON: Lesson = {
  id: 'llevar-traer-battle',
  title: 'Llevar թե Traer?',
  description: 'Սովորիր տարբերությունը և հաղթիր մրցույթում:',
  progress: 0,
  exercises: [
    { id: 'lt1', type: ExerciseType.MULTIPLE_CHOICE, question: 'Yo ___ comida a la fiesta (այստեղից այնտեղ).', options: ['llevo', 'traigo', 'lleva'], answer: 'llevo', translation: 'Llevar - տանել (away from here)' },
    { id: 'lt2', type: ExerciseType.MULTIPLE_CHOICE, question: 'Él ___ flores a mi casa (այնտեղից այստեղ).', options: ['trae', 'lleva', 'traigo'], answer: 'trae', translation: 'Traer - բերել (towards here)' },
    { id: 'lt3', type: ExerciseType.MULTIPLE_CHOICE, question: '¿Tú ___ el libro mañana?', options: ['traes', 'llevas', 'lleva'], answer: 'traes', translation: 'Դու կբերե՞ս գիրքը վաղը:' },
    { id: 'lt4', type: ExerciseType.MULTIPLE_CHOICE, question: 'Nosotros ___ los documentos a la oficina.', options: ['llevamos', 'traemos', 'llevan'], answer: 'llevamos', translation: 'Մենք տանում ենք փաստաթղթերը գրասենյակ:' },
    { id: 'lt5', type: ExerciseType.MULTIPLE_CHOICE, question: '¿Me ___ un vaso de agua?', options: ['traes', 'llevas', 'trae'], answer: 'traes', translation: 'Ինձ մի բաժակ ջուր կբերե՞ս:' },
    { id: 'lt6', type: ExerciseType.SENTENCE_BUILDER, question: 'Ես բերում եմ նվեր', options: ['Yo', 'traigo', 'un', 'regalo'], answer: 'Yo traigo un regalo' },
    { id: 'lt7', type: ExerciseType.SENTENCE_BUILDER, question: 'Նա տանում է պայուսակը', options: ['Él', 'lleva', 'la', 'bolsa'], answer: 'Él lleva la bolsa' },
    { id: 'lt8', type: ExerciseType.SENTENCE_BUILDER, question: 'Մենք բերում ենք հաց', options: ['Nosotros', 'traemos', 'pan'], answer: 'Nosotros traemos pan' },
    { id: 'lt9', type: ExerciseType.SENTENCE_BUILDER, question: 'Դու տանում ես շանը', options: ['Tú', 'llevas', 'al', 'perro'], answer: 'Tú llevas al perro' },
    { id: 'lt10', type: ExerciseType.SENTENCE_BUILDER, question: 'Նրանք բերում են լուրեր', options: ['Ellos', 'traen', 'noticias'], answer: 'Ellos traen noticias' },
  ]
};
