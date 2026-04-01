// 1. DATOS: Arreglos de objetos
const propiedades_venta = [
    {
        nombre: 'Apartamento de lujo en zona exclusiva',
        src: 'https://fotos.perfil.com/2018/09/21/trim/950/534/nueva-york-09212018-366965.jpg',
        descripcion: 'Este apartamento de lujo está ubicado en una exclusiva zona residencial',
        ubicacion: '123 Luxury Lane, Prestige Suburb, CA 45678',
        habitaciones: 4,
        banos: 4,
        costo: 5000,
        smoke: false,
        pets: false
    },
    {
        nombre: 'Apartamento acogedor en la montaña',
        src: 'https://cdn.bioguia.com/embed/3d0fb0142790e6b90664042cbafcb1581427139/furgoneta.jpg',
        descripcion: 'Este apartamento acogedor está situado en lo alto de una montaña',
        ubicacion: '789 Mountain Road, CA 23456',
        habitaciones: 2,
        banos: 1,
        costo: 1200,
        smoke: true,
        pets: true
    },
    {
        nombre: 'Penthouse de lujo con terraza panorámica',
        src: 'https://resizer.glanacion.com/resizer/fhK-tSVag_8UGJjPMgWrspslPoU=/768x0/filters:quality(80)/cloudfront-us-east-1.images.arcpublishing.com/lanacionar/CUXVMXQE4JD5XIXX4X3PDZAVMY.jpg',
        descripcion: 'Este penthouse de lujo ofrece una terraza panorámica espectacular',
        ubicacion: '567 Skyline Avenue, CA 56789',
        habitaciones: 3,
        banos: 3,
        costo: 4500,
        smoke: false,
        pets: true
    }
];

const propiedades_alquiler = [
    {
        nombre: 'Apartamento en el centro de la ciudad',
        src: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267',
        descripcion: 'Este apartamento de 2 habitaciones está en el corazón de la ciudad',
        ubicacion: '123 Main Street, Anytown, CA 91234',
        habitaciones: 2,
        banos: 2,
        costo: 2000,
        smoke: false,
        pets: true
    },
    {
        nombre: 'Apartamento luminoso con vista al mar',
        src: 'https://images.unsplash.com/photo-1669071192880-0a94316e6e09',
        descripcion: 'Este hermoso apartamento ofrece una vista impresionante al mar',
        ubicacion: '456 Ocean Avenue, CA 56789',
        habitaciones: 3,
        banos: 3,
        costo: 2500,
        smoke: true,
        pets: true
    },
    {
        nombre: 'Condominio moderno en zona residencial',
        src: 'https://images.unsplash.com/photo-1567496898669-ee935f5f647a',
        descripcion: 'Elegante condominio moderno ubicado en zona tranquila',
        ubicacion: '123 Main Street, CA 91234',
        habitaciones: 2,
        banos: 2,
        costo: 2200,
        smoke: false,
        pets: false
    }
];

// Función render
const renderizar = (arreglo, contenedorId, max = arreglo.length) => {
    const contenedor = document.getElementById(contenedorId);
    if (!contenedor) return;

    let html = "";
    // Se recorre el máximo de elemntos del arreglo
    for (let i = 0; i < max && i < arreglo.length; i++) {
        const p = arreglo[i];
        html += `
        <div class="col-md-4 mb-4">
            <div class="card">
                <img src="${p.src}" class="card-img-top" alt="${p.nombre}" />
                <div class="card-body">
                    <h5 class="card-title">${p.nombre}</h5>
                    <p class="card-text">${p.descripcion}</p>
                    <p><i class="fas fa-map-marker-alt"></i> ${p.ubicacion}</p>
                    <p><i class="fas fa-bed"></i> ${p.habitaciones} Habitaciones |
                       <i class="fas fa-bath"></i> ${p.banos} Baños
                    </p>
                    <p><i class="fas fa-dollar-sign"></i> ${p.costo}</p>
                    
                    <p class="${p.smoke ? 'text-success' : 'text-danger'}">
                        <i class="fas ${p.smoke ? 'fa-smoking' : 'fa-smoking-ban'}"></i> 
                        ${p.smoke ? 'Permitido fumar' : 'No se permite fumar'}
                    </p>

                    <p class="${p.pets ? 'text-success' : 'text-danger'}">
                        <i class="fas ${p.pets ? 'fa-paw' : 'fa-ban'}"></i> 
                        ${p.pets ? 'Mascotas permitidas' : 'No se permiten mascotas'}
                    </p>
                </div>
            </div>
        </div>`;
    }
    contenedor.innerHTML = html;
};

// Ejecución Detecta qué renderizar según el ID presente en el HTML

renderizar(propiedades_venta, 'venta-index', 3);
renderizar(propiedades_alquiler, 'alquiler-index', 3);
renderizar(propiedades_venta, 'contenedor-venta-full');
renderizar(propiedades_alquiler, 'contenedor-alquiler-full');