import type { Locale } from "@/content/site";

export type ServiceCopy = {
  metaTitle: Record<Locale, string>;
  metaDescription: Record<Locale, string>;
  card: Record<Locale, string>;
  cardLink: Record<Locale, string>;
  lede: Record<Locale, string>;
  paragraphs: Record<Locale, string[]>;
  applications: Record<Locale, string[]>;
  estimatePoints: Record<Locale, string[]>;
  cta: Record<Locale, string>;
  faqs: { q: Record<Locale, string>; a: Record<Locale, string> }[];
};

export const serviceCopy: Record<string, ServiceCopy> = {
  "interior-painting": {
    metaTitle: {
      en: "Interior Painting in Massachusetts",
      es: "Pintura interior en Massachusetts",
    },
    metaDescription: {
      en: "Interior painting for homes and commercial spaces in Massachusetts. Tell BCS which rooms, walls, ceilings, or trim you want updated.",
      es: "Pintura interior para viviendas y espacios comerciales en Massachusetts. Indique a BCS qué ambientes, paredes, techos o acabados desea actualizar.",
    },
    card: {
      en: "Refresh rooms in a home or a commercial space, planned around the surfaces you want painted.",
      es: "Renueve ambientes de una vivienda o un local, con el alcance definido por las superficies que desea pintar.",
    },
    cardLink: {
      en: "Interior painting details",
      es: "Detalles de pintura interior",
    },
    lede: {
      en: "Interior painting covers homes and commercial spaces. The scope starts with the rooms and surfaces you want to update.",
      es: "La pintura interior cubre viviendas y espacios comerciales. El alcance empieza por los ambientes y las superficies que desea actualizar.",
    },
    paragraphs: {
      en: [
        "Walls, ceilings, doors, and trim can all be part of the request. Share how the space is used so the work can be planned around what needs to stay accessible.",
        "A residence, an office, or a customer-facing room can be estimated from the same form. Residential and commercial interior painting are both part of the core work.",
      ],
      es: [
        "Paredes, techos, puertas y acabados pueden formar parte de la solicitud. Cuéntenos cómo se usa el espacio para planear el trabajo según lo que debe seguir accesible.",
        "Una vivienda, una oficina o un local de atención al público se pueden presupuestar desde el mismo formulario. La pintura interior residencial y comercial forma parte del trabajo principal.",
      ],
    },
    applications: {
      en: [
        "Walls and ceilings",
        "Doors and trim",
        "Homes that remain in use during the project",
        "Offices, retail rooms, and other commercial interiors",
      ],
      es: [
        "Paredes y techos",
        "Puertas y acabados",
        "Viviendas que siguen en uso durante el trabajo",
        "Oficinas, locales y otros interiores comerciales",
      ],
    },
    estimatePoints: {
      en: [
        "Home or commercial property",
        "Rooms or areas to paint",
        "Current finish and any surfaces to leave as they are",
        "City and ZIP code",
        "The timing you have in mind",
      ],
      es: [
        "Vivienda o propiedad comercial",
        "Ambientes o áreas a pintar",
        "Acabado actual y superficies que deben quedar igual",
        "Ciudad y código ZIP",
        "El plazo que tiene en mente",
      ],
    },
    cta: {
      en: "Request an interior painting estimate",
      es: "Solicitar un presupuesto de pintura interior",
    },
    faqs: [
      {
        q: {
          en: "Can you paint a space that stays in use?",
          es: "¿Pueden pintar un espacio que sigue en uso?",
        },
        a: {
          en: "Often, yes. Tell us how the rooms are used and what needs to stay accessible. That shapes the scope before any work is scheduled.",
          es: "Con frecuencia, sí. Indique cómo se usan los ambientes y qué debe seguir accesible. Eso define el alcance antes de programar el trabajo.",
        },
      },
      {
        q: {
          en: "Do you paint both homes and businesses?",
          es: "¿Pintan viviendas y negocios?",
        },
        a: {
          en: "Yes. Interior painting is offered for residential and commercial properties in the Massachusetts service area.",
          es: "Sí. La pintura interior se ofrece para propiedades residenciales y comerciales en el área de servicio de Massachusetts.",
        },
      },
    ],
  },
  "exterior-painting": {
    metaTitle: {
      en: "Exterior Painting in Massachusetts",
      es: "Pintura exterior en Massachusetts",
    },
    metaDescription: {
      en: "Exterior painting for residential and commercial buildings in Massachusetts. Surface, existing paint, and weather exposure shape the plan.",
      es: "Pintura exterior para edificios residenciales y comerciales en Massachusetts. La superficie, la pintura existente y la exposición al clima definen el plan.",
    },
    card: {
      en: "Plan facade work around the surface, the existing paint, and how the building meets the weather.",
      es: "Planifique la fachada según la superficie, la pintura existente y la exposición del edificio al clima.",
    },
    cardLink: {
      en: "Exterior painting details",
      es: "Detalles de pintura exterior",
    },
    lede: {
      en: "Exterior painting is planned around the surface, the condition of the paint already there, and how the building is exposed to weather.",
      es: "La pintura exterior se planifica según la superficie, el estado de la pintura existente y la exposición del edificio al clima.",
    },
    paragraphs: {
      en: [
        "A house facade and a commercial exterior do not call for the same preparation. The estimate starts with the material and with what the current finish is doing.",
        "Residential and commercial exteriors are both core painting work. Massachusetts weather belongs in the plan, so share the exposure and the season you have in mind.",
      ],
      es: [
        "La fachada de una casa y el exterior de un local no piden la misma preparación. El presupuesto empieza por el material y por el estado del acabado actual.",
        "Los exteriores residenciales y comerciales forman parte de la pintura principal. El clima de Massachusetts entra en el plan: indique la exposición y la época que tiene en mente.",
      ],
    },
    applications: {
      en: [
        "Residential facades",
        "Commercial exteriors",
        "Trim, doors, and entries",
        "Surfaces reviewed before a method is chosen",
      ],
      es: [
        "Fachadas residenciales",
        "Exteriores comerciales",
        "Molduras, puertas y accesos",
        "Superficies revisadas antes de elegir el método",
      ],
    },
    estimatePoints: {
      en: [
        "Type of exterior surface",
        "Condition of the existing paint",
        "How exposed that side of the building is",
        "City and ZIP code",
        "The timing you have in mind",
      ],
      es: [
        "Tipo de superficie exterior",
        "Estado de la pintura existente",
        "Qué tan expuesta está esa fachada",
        "Ciudad y código ZIP",
        "El plazo que tiene en mente",
      ],
    },
    cta: {
      en: "Request an exterior painting estimate",
      es: "Solicitar un presupuesto de pintura exterior",
    },
    faqs: [
      {
        q: {
          en: "What changes the plan for an exterior?",
          es: "¿Qué cambia el plan de un exterior?",
        },
        a: {
          en: "The surface, the condition of the existing paint, and weather exposure. A short description plus the city and ZIP code is enough to start.",
          es: "La superficie, el estado de la pintura existente y la exposición al clima. Una descripción breve, con ciudad y código ZIP, alcanza para empezar.",
        },
      },
      {
        q: {
          en: "Are commercial buildings included?",
          es: "¿Se incluyen edificios comerciales?",
        },
        a: {
          en: "Yes. Commercial exteriors are part of exterior painting and can be estimated alongside homes.",
          es: "Sí. Los exteriores comerciales forman parte de la pintura exterior y se pueden presupuestar igual que las viviendas.",
        },
      },
    ],
  },
  "cabinet-painting": {
    metaTitle: {
      en: "Cabinet Painting in Massachusetts",
      es: "Pintura de gabinetes en Massachusetts",
    },
    metaDescription: {
      en: "Cabinet painting for kitchens and other rooms in Massachusetts. Share the material, current condition, and the finish you want.",
      es: "Pintura de gabinetes para cocinas y otros espacios en Massachusetts. Indique el material, el estado actual y el acabado que desea.",
    },
    card: {
      en: "Update kitchens and other rooms by painting cabinets that are already in place.",
      es: "Actualice cocinas y otros espacios pintando gabinetes que ya están instalados.",
    },
    cardLink: {
      en: "Cabinet painting details",
      es: "Detalles de pintura de gabinetes",
    },
    lede: {
      en: "Cabinet painting updates kitchens and other rooms by refinishing cabinets that stay in place.",
      es: "La pintura de gabinetes actualiza cocinas y otros espacios al renovar el acabado de gabinetes que permanecen en su sitio.",
    },
    paragraphs: {
      en: [
        "A useful estimate depends on the material, the condition of the current finish, and the look you want. Replacing the cabinets is a different project.",
        "If you know the material, include it. If you do not, say so. Photos of the doors, frames, and any damage help BCS review the scope.",
      ],
      es: [
        "Un presupuesto útil depende del material, del estado del acabado actual y del resultado que busca. Reemplazar los gabinetes es otro tipo de trabajo.",
        "Si conoce el material, indíquelo. Si no, dígalo. Las fotos de las puertas, los marcos y cualquier daño ayudan a BCS a revisar el alcance.",
      ],
    },
    applications: {
      en: [
        "Kitchen cabinets",
        "Cabinets in baths, laundry rooms, and built-ins",
        "Boxes and doors that remain installed",
        "A new color or sheen on a sound finish",
      ],
      es: [
        "Gabinetes de cocina",
        "Gabinetes de baño, lavadero y muebles empotrados",
        "Cajas y puertas que siguen instaladas",
        "Un color o brillo nuevo sobre un acabado en buen estado",
      ],
    },
    estimatePoints: {
      en: [
        "Where the cabinets are",
        "Material, if you know it",
        "Current condition, including peeling or damage",
        "The finish you want",
        "City and ZIP code",
      ],
      es: [
        "Dónde están los gabinetes",
        "Material, si lo conoce",
        "Estado actual, incluido descascarado o daño",
        "El acabado que desea",
        "Ciudad y código ZIP",
      ],
    },
    cta: {
      en: "Request a cabinet painting estimate",
      es: "Solicitar un presupuesto de pintura de gabinetes",
    },
    faqs: [
      {
        q: {
          en: "Do the cabinets need to be replaced?",
          es: "¿Hay que reemplazar los gabinetes?",
        },
        a: {
          en: "No. This service paints cabinets you already have. The estimate depends on material and condition.",
          es: "No. Este servicio pinta gabinetes que usted ya tiene. El presupuesto depende del material y del estado.",
        },
      },
      {
        q: {
          en: "What should I include in the request?",
          es: "¿Qué debo incluir en la solicitud?",
        },
        a: {
          en: "The material if you know it, the current condition, and the finish you want. Note the city and ZIP code so coverage can be confirmed.",
          es: "El material si lo conoce, el estado actual y el acabado que desea. Indique la ciudad y el código ZIP para confirmar la cobertura.",
        },
      },
    ],
  },
  "power-washing": {
    metaTitle: {
      en: "Power Washing Consultation",
      es: "Consulta de lavado a presión",
    },
    metaDescription: {
      en: "Power washing for exterior surfaces, reviewed for compatibility. BCS confirms whether the surface and the project are a fit.",
      es: "Lavado a presión para superficies exteriores, sujeto a compatibilidad. BCS confirma si la superficie y el proyecto son adecuados.",
    },
    card: {
      en: "Exterior washing, offered when the surface and the project are compatible.",
      es: "Lavado de exteriores, cuando la superficie y el proyecto son compatibles.",
    },
    cardLink: {
      en: "Power washing details",
      es: "Detalles del lavado a presión",
    },
    lede: {
      en: "Power washing is a complementary service for exterior surfaces. It is offered when the surface and the project are a fit.",
      es: "El lavado a presión es un servicio complementario para superficies exteriores. Se ofrece cuando la superficie y el proyecto son compatibles.",
    },
    paragraphs: {
      en: [
        "Not every material should be washed the same way. Compatibility is reviewed before any work is recommended, and a surface can be declined when washing is not appropriate.",
        "Request it on its own or with exterior painting. Describe the surface and what you want cleaned, plus the city and ZIP code.",
      ],
      es: [
        "No todos los materiales se lavan de la misma forma. La compatibilidad se revisa antes de recomendar el trabajo, y una superficie puede quedar fuera cuando el lavado no es adecuado.",
        "Puede solicitarlo solo o junto con la pintura exterior. Describa la superficie y lo que desea limpiar, además de la ciudad y el código ZIP.",
      ],
    },
    applications: {
      en: [
        "Exterior surfaces reviewed before washing",
        "Cleaning discussed alongside exterior painting",
        "Materials for which washing is appropriate",
      ],
      es: [
        "Superficies exteriores revisadas antes del lavado",
        "Limpieza conversada junto con la pintura exterior",
        "Materiales para los que el lavado es adecuado",
      ],
    },
    estimatePoints: {
      en: [
        "What the surface is",
        "What you want cleaned",
        "Whether painting is also being considered",
        "City and ZIP code",
      ],
      es: [
        "De qué material es la superficie",
        "Qué desea limpiar",
        "Si también está considerando pintura",
        "Ciudad y código ZIP",
      ],
    },
    cta: {
      en: "Ask about power washing",
      es: "Consultar por lavado a presión",
    },
    faqs: [
      {
        q: {
          en: "Is every exterior a candidate for power washing?",
          es: "¿Todo exterior se puede lavar a presión?",
        },
        a: {
          en: "No. Compatibility depends on the surface and the project. The request is a consultation, not a promise that washing will go ahead.",
          es: "No. La compatibilidad depende de la superficie y del proyecto. La solicitud es una consulta, no una confirmación de que el lavado se hará.",
        },
      },
    ],
  },
  demolition: {
    metaTitle: {
      en: "Demolition as a Complementary Service",
      es: "Demolición como servicio complementario",
    },
    metaDescription: {
      en: "Selective demolition reviewed case by case. Describe the area and the work so BCS can confirm scope and availability.",
      es: "Demolición selectiva evaluada caso por caso. Describa el área y el trabajo para que BCS confirme alcance y disponibilidad.",
    },
    card: {
      en: "Selective removal, with scope and availability reviewed for each request.",
      es: "Retiro selectivo, con alcance y disponibilidad revisados en cada solicitud.",
    },
    cardLink: {
      en: "Demolition details",
      es: "Detalles de demolición",
    },
    lede: {
      en: "Demolition is complementary to painting. Scope and availability are reviewed case by case.",
      es: "La demolición complementa la pintura. El alcance y la disponibilidad se revisan caso por caso.",
    },
    paragraphs: {
      en: [
        "Describe the area and the work you have in mind. A wall, a run of cabinets, or a small interior removal are different requests, and not every request will be a fit.",
        "Painting remains the primary service. Demolition is discussed when it belongs to preparing a space, and only after the description is clear.",
      ],
      es: [
        "Describa el área y el trabajo que tiene en mente. Un muro, una línea de gabinetes o un retiro interior pequeño son solicitudes distintas, y no todas encajan.",
        "La pintura sigue siendo el servicio principal. La demolición se conversa cuando forma parte de preparar un espacio, y solo cuando la descripción está clara.",
      ],
    },
    applications: {
      en: [
        "Selective interior removal in a described area",
        "Work reviewed for fit and availability",
        "Projects where painting may follow",
      ],
      es: [
        "Retiro interior selectivo en un área descrita",
        "Trabajo revisado según encaje y disponibilidad",
        "Proyectos en los que la pintura puede continuar después",
      ],
    },
    estimatePoints: {
      en: [
        "What you want removed",
        "Where it is in the property",
        "Access limits we should know about",
        "City and ZIP code",
        "Whether painting is planned afterward",
      ],
      es: [
        "Qué desea retirar",
        "Dónde está en la propiedad",
        "Límites de acceso que debamos conocer",
        "Ciudad y código ZIP",
        "Si después está prevista la pintura",
      ],
    },
    cta: {
      en: "Describe a demolition request",
      es: "Describir una solicitud de demolición",
    },
    faqs: [
      {
        q: {
          en: "Is demolition available on every project?",
          es: "¿La demolición está disponible en todos los proyectos?",
        },
        a: {
          en: "No. It is evaluated one request at a time. A clear description of the area and the intended work is needed before availability can be confirmed.",
          es: "No. Se evalúa solicitud por solicitud. Hace falta una descripción clara del área y del trabajo previsto antes de confirmar disponibilidad.",
        },
      },
    ],
  },
};
