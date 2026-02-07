AOS.init({ duration: 900, once: true });

const text = "Aspiring Software Developer | B.Tech CSE";
let i = 0;

function type() {
  if (i < text.length) {
    document.getElementById("typing").innerHTML += text.charAt(i);
    i++;
    setTimeout(type, 60);
  }
}
type();
