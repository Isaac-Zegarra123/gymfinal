export const niveles = [
  {
    key: "principiante",
    label: "Principiante",
    icono: "fa-solid fa-seedling",
    color: "#22c55e",
    bg: "#f0fdf4",
    desc: "Ideal para comenzar",
  },
  {
    key: "intermedio",
    label: "Intermedio",
    icono: "fa-solid fa-fire",
    color: "#f59e0b",
    bg: "#fffbeb",
    desc: "Para quienes ya entrenan",
  },
  {
    key: "avanzado",
    label: "Avanzado",
    icono: "fa-solid fa-bolt",
    color: "#ef4444",
    bg: "#fff1f2",
    desc: "Alto rendimiento",
  },
];

export const rutinas = {
  principiante: [
    {
      grupo: "Pecho",
      icono: "fa-solid fa-dumbbell",
      color: "#3b82f6",
      ejercicios: [
        { nombre: "Flexiones", series: 3, reps: "10", descanso: "60s" },
        { nombre: "Press banca", series: 3, reps: "8", descanso: "90s" },
        {
          nombre: "Aperturas mancuernas",
          series: 3,
          reps: "12",
          descanso: "60s",
        },
      ],
    },
    {
      grupo: "Espalda",
      icono: "fa-solid fa-arrows-up-down",
      color: "#8b5cf6",
      ejercicios: [
        { nombre: "Jalón al pecho", series: 3, reps: "10", descanso: "90s" },
        {
          nombre: "Remo con mancuerna",
          series: 3,
          reps: "10",
          descanso: "60s",
        },
        { nombre: "Superman en suelo", series: 3, reps: "15", descanso: "45s" },
      ],
    },
    {
      grupo: "Piernas",
      icono: "fa-solid fa-shoe-prints",
      color: "#ec4899",
      ejercicios: [
        { nombre: "Sentadilla libre", series: 3, reps: "12", descanso: "90s" },
        { nombre: "Zancadas", series: 3, reps: "10", descanso: "60s" },
        {
          nombre: "Extensión cuádriceps",
          series: 3,
          reps: "12",
          descanso: "60s",
        },
      ],
    },
    {
      grupo: "Hombros y brazos",
      icono: "fa-solid fa-hand-fist",
      color: "#14b8a6",
      ejercicios: [
        { nombre: "Press militar", series: 3, reps: "10", descanso: "60s" },
        { nombre: "Curl de bíceps", series: 3, reps: "12", descanso: "45s" },
        { nombre: "Extensión tríceps", series: 3, reps: "12", descanso: "45s" },
      ],
    },
  ],
  intermedio: [
    {
      grupo: "Pecho",
      icono: "fa-solid fa-dumbbell",
      color: "#3b82f6",
      ejercicios: [
        {
          nombre: "Press banca inclinado",
          series: 4,
          reps: "10",
          descanso: "90s",
        },
        {
          nombre: "Fondos en paralelas",
          series: 4,
          reps: "12",
          descanso: "60s",
        },
        {
          nombre: "Crossover en polea",
          series: 3,
          reps: "15",
          descanso: "60s",
        },
      ],
    },
    {
      grupo: "Espalda",
      icono: "fa-solid fa-arrows-up-down",
      color: "#8b5cf6",
      ejercicios: [
        { nombre: "Dominadas", series: 4, reps: "8", descanso: "90s" },
        { nombre: "Remo en barra T", series: 4, reps: "10", descanso: "90s" },
        {
          nombre: "Peso muerto rumano",
          series: 3,
          reps: "10",
          descanso: "120s",
        },
      ],
    },
    {
      grupo: "Piernas",
      icono: "fa-solid fa-shoe-prints",
      color: "#ec4899",
      ejercicios: [
        {
          nombre: "Sentadilla búlgara",
          series: 4,
          reps: "10",
          descanso: "90s",
        },
        { nombre: "Prensa de piernas", series: 4, reps: "12", descanso: "90s" },
        { nombre: "Curl femoral", series: 3, reps: "12", descanso: "60s" },
      ],
    },
    {
      grupo: "Hombros y brazos",
      icono: "fa-solid fa-hand-fist",
      color: "#14b8a6",
      ejercicios: [
        {
          nombre: "Elevaciones laterales",
          series: 4,
          reps: "15",
          descanso: "45s",
        },
        { nombre: "Curl martillo", series: 4, reps: "12", descanso: "60s" },
        { nombre: "Press francés", series: 4, reps: "12", descanso: "60s" },
      ],
    },
  ],
  avanzado: [
    {
      grupo: "Pecho",
      icono: "fa-solid fa-dumbbell",
      color: "#3b82f6",
      ejercicios: [
        {
          nombre: "Press banca pesado",
          series: 5,
          reps: "5",
          descanso: "180s",
        },
        {
          nombre: "Aperturas polea baja",
          series: 4,
          reps: "12",
          descanso: "60s",
        },
        {
          nombre: "Flexiones con lastre",
          series: 4,
          reps: "15",
          descanso: "90s",
        },
      ],
    },
    {
      grupo: "Espalda",
      icono: "fa-solid fa-arrows-up-down",
      color: "#8b5cf6",
      ejercicios: [
        { nombre: "Peso muerto", series: 5, reps: "5", descanso: "180s" },
        {
          nombre: "Dominadas lastradas",
          series: 4,
          reps: "8",
          descanso: "120s",
        },
        { nombre: "Remo Pendlay", series: 4, reps: "8", descanso: "120s" },
      ],
    },
    {
      grupo: "Piernas",
      icono: "fa-solid fa-shoe-prints",
      color: "#ec4899",
      ejercicios: [
        {
          nombre: "Sentadilla profunda",
          series: 5,
          reps: "5",
          descanso: "180s",
        },
        {
          nombre: "Hip thrust con barra",
          series: 4,
          reps: "10",
          descanso: "120s",
        },
        {
          nombre: "Zancada mancuernas",
          series: 4,
          reps: "12",
          descanso: "90s",
        },
      ],
    },
    {
      grupo: "Hombros y brazos",
      icono: "fa-solid fa-hand-fist",
      color: "#14b8a6",
      ejercicios: [
        { nombre: "Press Arnold", series: 4, reps: "10", descanso: "90s" },
        { nombre: "Curl concentrado", series: 4, reps: "12", descanso: "60s" },
        { nombre: "Fondos lastrados", series: 4, reps: "10", descanso: "90s" },
      ],
    },
  ],
};
