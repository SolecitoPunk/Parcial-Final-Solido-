/*
 * Registro de temas. Cada archivo de esta carpeta llama a addTopic({...}).
 *
 * Formato de un tema:
 *   id, title, icon, color, day (1–4 del plan), source (presentación original), authors
 *   cards:     [{ title, body (HTML), viz?: nombre registrado en VIZ.registry }]
 *   formulas:  [[nombre, expresión HTML]]
 *   questions: [{ q, o: [4 opciones], a: índice correcto, e: explicación }]
 * Las opciones se barajan al mostrarse, así que el índice correcto puede ser siempre el mismo.
 */
window.TOPICS = [];
window.addTopic = function (t) {
  t.questions.forEach((q, i) => {
    q.id = `${t.id}:${i}`;
    q.topic = t.id;
  });
  window.TOPICS.push(t);
};
