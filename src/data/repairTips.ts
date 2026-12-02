export interface RepairTip {
  id: string;
  title: string;
  icon: string;
  summary: string;
  do: string[];
  avoid: string[];
  note?: string;
}

/**
 * Consejos técnicos responsables.
 * Redactados para orientar al usuario sin poner en riesgo el equipo
 * ni su seguridad. No reemplazan un diagnóstico presencial.
 */
export const repairTips: RepairTip[] = [
  {
    id: 'mojado',
    title: 'Tu celular se mojó',
    icon: 'Droplets',
    summary:
      'El agua y la humedad pueden dañar la placa y provocar cortocircuitos, incluso cuando el equipo todavía enciende.',
    do: [
      'Apágalo de inmediato si la pantalla responde.',
      'Sécalo por fuera con un paño de microfibra y retira la funda.',
      'Llévalo a revisión lo antes posible, aunque parezca funcionar.',
    ],
    avoid: [
      'No lo conectes al cargador ni a una computadora.',
      'No uses secador, horno ni ninguna fuente de calor.',
      'No lo metas en arroz: no absorbe la humedad interna y deja polvo.',
    ],
    note: 'La corrosión puede avanzar durante los días siguientes. Un diagnóstico a tiempo evita daños mayores.',
  },
  {
    id: 'no-enciende',
    title: 'Tu celular no enciende',
    icon: 'Power',
    summary:
      'Antes de pensar en una falla grave, conviene descartar carga, cable o un bloqueo temporal del sistema.',
    do: [
      'Cárgalo entre 30 y 45 minutos con un cargador y un cable que sepas que funcionan.',
      'Prueba otro tomacorriente y mantén presionado el botón de encendido unos 20 segundos.',
      'Si la batería es extraíble, revisa que los contactos estén limpios y bien puestos.',
    ],
    avoid: [
      'No insistas si la batería está hinchada o el equipo se calienta.',
      'No uses cargadores de procedencia dudosa.',
      'No abras el equipo ni hagas puentes en la batería.',
    ],
  },
  {
    id: 'bateria',
    title: 'La batería se agota muy rápido',
    icon: 'BatteryExclamationPoint',
    summary:
      'El consumo excesivo suele venir de aplicaciones en segundo plano, mala señal o desgaste natural de la batería.',
    do: [
      'Revisa el consumo por aplicación en Ajustes › Batería.',
      'Baja el brillo y desactiva ubicación o Bluetooth cuando no los uses.',
      'Actualiza las aplicaciones y prueba el modo avión en zonas con mala señal.',
    ],
    avoid: [
      'No uses “aceleradores” o limpiadores milagrosos.',
      'No dejes el equipo conectado al cargador de forma permanente.',
      'No instales baterías genéricas sin certificación.',
    ],
    note: 'Si el problema continúa después de varios ciclos de carga, puede ser desgaste de la batería o una fuga en la placa.',
  },
  {
    id: 'pantalla',
    title: 'La pantalla se rompió',
    icon: 'MonitorSmartphone',
    summary:
      'Una grieta debilita el vidrio y rompe el sellado del equipo. El táctil o la imagen pueden fallar con el tiempo.',
    do: [
      'Cubre el área con una lámina protectora o cinta suave para evitar cortes.',
      'Si el táctil responde mal, haz un respaldo de tus datos cuanto antes.',
      'Acude a revisión para evaluar si solo se cambia el vidrio o toda la pantalla.',
    ],
    avoid: [
      'No pegues los pedazos con adhesivos fuertes.',
      'No presiones la pantalla para intentar que “encaje”.',
      'No expongas el equipo al agua: la grieta ya no protege.',
    ],
  },
  {
    id: 'no-carga',
    title: 'El celular dejó de cargar',
    icon: 'Plug',
    summary:
      'El puerto de carga acumula polvo y pelusa con facilidad. También puede fallar el cable, el cargador o la batería.',
    do: [
      'Prueba otro cable y otro cargador certificados.',
      'Revisa el puerto con una linterna: si hay pelusa, un cepillo seco y suave puede ayudar.',
      'Si el equipo lo permite, prueba la carga inalámbrica para comparar.',
    ],
    avoid: [
      'No introduzcas alfileres, agujas ni objetos metálicos en el puerto.',
      'No uses aire a presión directamente sobre el conector.',
      'No fuerces el cable ni lo dobles cerca del conector.',
    ],
  },
  {
    id: 'calor',
    title: 'El equipo se calienta demasiado',
    icon: 'Thermometer',
    summary:
      'El calor es normal al cargar o jugar, pero un equipo que se calienta sin usarse merece revisión.',
    do: [
      'Ciérralo y déjalo enfriar en un lugar fresco y ventilado.',
      'Quita la funda y desconéctalo del cargador.',
      'Revisa qué aplicaciones consumen energía en segundo plano.',
    ],
    avoid: [
      'No lo pongas en el refrigerador ni lo cubras con hielo: la condensación daña la placa.',
      'No lo uses mientras carga si se calienta de forma notable.',
      'No lo dejes bajo el sol o sobre superficies que acumulen calor.',
    ],
    note: 'Si se calienta estando apagado o sin uso, suspende la carga y solicita una revisión.',
  },
  {
    id: 'lento',
    title: 'El celular está muy lento',
    icon: 'Gauge',
    summary:
      'La falta de espacio, las aplicaciones pesadas y el sistema desactualizado son las causas más comunes.',
    do: [
      'Reinicia el equipo y libera espacio: deja al menos un 15 % libre.',
      'Desinstala aplicaciones que no uses y actualiza el sistema.',
      'Borra la caché de las aplicaciones más pesadas desde sus ajustes.',
    ],
    avoid: [
      'No instales aplicaciones que prometen “acelerar” el celular.',
      'No restablezcas de fábrica sin hacer un respaldo.',
      'No instales sistemas operativos por canales no oficiales.',
    ],
  },
  {
    id: 'audio',
    title: 'El altavoz o el micrófono no funcionan',
    icon: 'Volume2',
    summary:
      'Muchas veces es polvo en la rejilla, una funda mal ajustada o una aplicación con permisos bloqueados.',
    do: [
      'Revisa que la rejilla no esté tapada por polvo o por la funda.',
      'Prueba una llamada con altavoz y otra con auriculares para aislar la falla.',
      'Reinicia el equipo y revisa los permisos del micrófono.',
    ],
    avoid: [
      'No introduzcas objetos ni aire a presión en la rejilla.',
      'No apliques agua ni alcohol en exceso.',
      'No subas el volumen al máximo para “probar” si hay distorsión.',
    ],
  },
  {
    id: 'senal',
    title: 'El celular se quedó sin señal',
    icon: 'Signal',
    summary:
      'Puede ser cobertura del operador, una SIM mal insertada o un problema de la antena del equipo.',
    do: [
      'Activa y desactiva el modo avión para forzar la reconexión.',
      'Reinicia el equipo y revisa que la SIM esté bien insertada.',
      'Prueba la SIM en otro celular para saber si el problema es de la línea.',
    ],
    avoid: [
      'No limes ni recortes la SIM para que entre.',
      'No fuerces la bandeja ni uses herramientas improvisadas.',
      'No modifiques el IMEI ni uses supuestos “liberadores” de señal.',
    ],
  },
  {
    id: 'sistema',
    title: 'El sistema muestra errores constantemente',
    icon: 'Bug',
    summary:
      'Los cierres inesperados y los mensajes de error suelen resolverse con actualizaciones y una limpieza de caché.',
    do: [
      'Reinicia el equipo y actualiza las aplicaciones y el sistema.',
      'Borra la caché de la aplicación que falla.',
      'Haz un respaldo antes de cualquier cambio profundo.',
    ],
    avoid: [
      'No ignores los avisos de poco almacenamiento.',
      'No restablezcas de fábrica sin respaldar tus datos.',
      'No instales versiones modificadas del sistema sin asesoría.',
    ],
    note: 'Si los errores aparecen después de una caída o de un contacto con líquido, conviene revisar el hardware.',
  },
];
