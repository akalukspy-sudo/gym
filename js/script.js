// Esperar unos segundos y ocultar intro
    window.addEventListener("load", () => {
      setTimeout(() => {
        document.getElementById("intro").classList.add("hidden");
        document.getElementById("contenido").classList.add("visible");
      }, 2000); // 2 segundos de intro
    });


document.addEventListener("DOMContentLoaded", () => {
  // --- Hamburguesa ---
  const hamburger = document.getElementById("hamburger");
  const nav = document.getElementById("nav");

  if (hamburger && nav) {
    hamburger.addEventListener("click", () => {
      nav.classList.toggle("show");
    });

    // Cerrar menú al hacer clic en un enlace
    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("show");
      });
    });
  }

  // --- Tema ---
  const btn = document.getElementById("btn");

  function cambiar() {
    if (document.body.classList.contains("dark-mode")) {
      document.body.classList.remove("dark-mode");
      document.body.classList.add("light-mode");
      localStorage.setItem("tema", "claro");
    } else {
      document.body.classList.remove("light-mode");
      document.body.classList.add("dark-mode");
      localStorage.setItem("tema", "oscuro");
    }
    cambiar_icono();
  }

  function cambiar_icono() {
    if (!btn) return;
    if (document.body.classList.contains("dark-mode")) {
      btn.innerText = "claro";
    } else {
      btn.innerText = "oscuro";
    }
  }

  // Inicializar tema guardado
  const temaGuardado = localStorage.getItem("tema");
  if (temaGuardado === "oscuro") {
    document.body.classList.add("dark-mode");
  } else {
    document.body.classList.add("light-mode");
  }
  cambiar_icono();

  // Acción del botón
  if (btn) {
    btn.addEventListener("click", cambiar);
  }
});


//scroll
// script.js
document.addEventListener("DOMContentLoaded", () => {
  const elementos = document.querySelectorAll(".scroll-reveal");

  const observer = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visible");
      }
    });
  }, { threshold: 0.2 }); // se activa cuando el 20% es visible

  elementos.forEach((el) => observer.observe(el));
});


//modal cards
document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("modal");
  const modalImg = document.getElementById("modal-img");
  const cerrar = document.querySelector(".cerrar");

  // Selecciona todas las imágenes dentro de las cards
  document.querySelectorAll(".card img").forEach(img => {
    img.addEventListener("click", () => {
      modal.style.display = "flex"; // muestra el modal
      modalImg.src = img.src;       // coloca la imagen clickeada
    });
  });

  // Cerrar modal al hacer clic en la X
  cerrar.addEventListener("click", () => {
    modal.style.display = "none";
  });

  // Cerrar modal al hacer clic fuera de la imagen
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });
});


//carrusel instalasiones
  const track = document.querySelector('.carousel-track');
  const prevBtn = document.querySelector('.prev');
  const nextBtn = document.querySelector('.next');
  let index = 0;

  nextBtn.addEventListener('click', () => {
    index = (index + 1) % track.children.length;
    track.style.transform = `translateX(-${index * 100}%)`;
  });

  prevBtn.addEventListener('click', () => {
    index = (index - 1 + track.children.length) % track.children.length;
    track.style.transform = `translateX(-${index * 100}%)`;
  });

//PReguntas frecuentes 

// FAQ Accordion
document.querySelectorAll(".faq-question").forEach(btn => {
  btn.addEventListener("click", () => {
    const answer = btn.nextElementSibling;
    answer.classList.toggle("open");
  });
});





  //galeria
  
function openModal(imgElement) {
  const modal = document.getElementById("modalgaleria");
  const modalImg = document.getElementById("modal-imggaleria");
  const caption = document.getElementById("caption");

  modal.style.display = "flex";
  modalImg.src = imgElement.src;
 // caption.innerHTML = imgElement.alt;
}

function closeModalgaleria() {
  document.getElementById("modalgaleria").style.display = "none";
}



//modalnoticia

// Seleccionar todos los botones "Leer más"
const botonesLeer = document.querySelectorAll('.btn-leer');
const modales = document.querySelectorAll('.modal-noticia');
const cerrar = document.querySelectorAll('.close-modal');

botonesLeer.forEach(btn => {
  btn.addEventListener('click', () => {
    const modalId = btn.getAttribute('data-modal');
    document.getElementById(modalId).style.display = 'flex';
  });
});

cerrar.forEach(x => {
  x.addEventListener('click', () => {
    x.closest('.modal-noticia').style.display = 'none';
  });
});

window.addEventListener('click', e => {
  modales.forEach(modal => {
    if (e.target === modal) {
      modal.style.display = 'none';
    }
  });
});


/*Formulario */
const btn = document.getElementById('button');

document.getElementById('form')
 .addEventListener('submit', function(event) {
   event.preventDefault();


   btn.value = 'Sending...';

   const serviceID = 'default_service';
   const templateID = 'template_fd2vf5j';

   emailjs.sendForm(serviceID, templateID, this)
    .then(() => {
      btn.value = 'Enviar';
      document.getElementById('modalf').style.display="flex";
      document.getElementById('lblresultado').innerHTML="El correo fue enviado correctamente";
      
    }, (err) => {
      btn.value = 'Send Email';
       document.getElementById('modalf').style.display="flex";
      document.getElementById('lblresultado').innerHTML="El correo no fue enviado";
      alert(JSON.stringify(err));
    });
});
/*CERRAR MODAL*/
function cerrarfor(){
document.getElementById('modalf').style.display="none";
}





//tienda
// Abrir modal con datos del producto
document.querySelectorAll('.btn-vermas').forEach(btn => {
  btn.addEventListener('click', function() {
    const card = this.closest('.card');
    const img = card.querySelector('img').src;
    const nombre = card.querySelector('h3').textContent;
    const descripcion = card.querySelector('.descripcion').textContent;
    const precio = card.querySelector('.precio').textContent;

    document.getElementById('modal-tienda-img').src = img;
    document.getElementById('modal-tienda-nombre').textContent = nombre;
    document.getElementById('modal-tienda-descripcion').textContent = descripcion;
    document.getElementById('modal-tienda-precio').textContent = precio;

    document.getElementById('modal-tienda').style.display = 'flex';
  });
});

// Cerrar modal
function cerrarModalTienda() {
  document.getElementById('modal-tienda').style.display = 'none';
}

// Cerrar con la X
document.querySelector('.modal-tienda-close').addEventListener('click', cerrarModalTienda);

// Cerrar al hacer clic fuera del contenido
window.addEventListener('click', function(e) {
  const modal = document.getElementById('modal-tienda');
  if (e.target === modal) {
    cerrarModalTienda();
  }
});


