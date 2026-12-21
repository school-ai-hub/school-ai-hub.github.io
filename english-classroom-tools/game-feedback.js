(() => {
  "use strict";
  const marks = Object.freeze({correct:"✓",retry:"×",partial:"●",review:"i"});
  function set(node,message,state = "") {
    if (Object.hasOwn(marks,state)) {
      node.dataset.answer = state;
      const icon = document.createElement("span");
      icon.className = "gf-mark";
      icon.setAttribute("aria-hidden","true");
      icon.textContent = marks[state];
      const caption = document.createElement("span");
      caption.textContent = message;
      node.replaceChildren(icon,caption);
    } else {
      delete node.dataset.answer;
      node.textContent = message;
    }
  }
  window.ClassroomFeedback = {set};
})();
