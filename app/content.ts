export const services = [
  { id: "pcb-design", title: "PCB Design", body: "Compact, low-power and RF boards designed to be manufactured, not only to work on the bench.", points: ["Multilayer and HDI layout", "RF and antenna design (BLE, sub-GHz, GPS)", "Controlled impedance and low-noise routing", "Rigid-flex and ultra-compact boards", "Power design", "Design for manufacture and assembly"] },
  { id: "embedded-iot", title: "Embedded & IoT", body: "Firmware for Nordic nRF, ESP32 and STM32, written with the battery in mind from day one.", points: ["BLE and sub-GHz wireless", "Low-power firmware and current budgets", "Custom drivers and sensor integration", "Real-time control", "Over-the-air updates and provisioning"] },
  { id: "sensor-fusion-dsp", title: "Sensor Fusion & DSP", body: "Turning noisy, affordable sensors into stable measurements you can act on.", points: ["Kalman, Madgwick and Mahony filtering", "Multi-sensor fusion", "Frequency-domain noise analysis", "Bias and drift compensation", "Models ported to embedded C++"] },
  { id: "mobile-apps", title: "Mobile Apps", body: "Companion apps that pair with your device, stream its data and make it readable.", points: ["BLE connectivity", "Live data and charts", "Device setup and updates", "Cross-platform and native"] },
  { id: "full-stack-dashboards", title: "Full-Stack & Dashboards", body: "The back end and web dashboards that take data from sensor to screen.", points: ["Web dashboards", "Device data pipelines", "Fleet monitoring", "Alerts and access control"] },
  { id: "simulations", title: "Simulations", body: "Model and check algorithms before committing them to hardware.", points: ["Mathematical modelling", "Digital filter design", "Algorithm validation"] },
];

export const industries = [
  { id: "wearables-health", title: "Wearables & Health", body: "Small, comfortable devices where size, battery life and signal quality all matter at once.", headline: "Wearables that stay small and accurate" },
  { id: "trackers-iot", title: "Trackers & IoT", body: "Long-range trackers and nodes, with dashboards to manage them.", headline: "Trackers built for range and battery life" },
  { id: "sports", title: "Sports", body: "Rugged motion and performance devices with data athletes can trust.", headline: "Performance, measured carefully" },
  { id: "industrial", title: "Industrial", body: "Controllers and sensing where accuracy, robustness and cost all have to be right.", headline: "Precision that holds up on the floor" },
  { id: "audio", title: "Audio", body: "Low-noise signal paths, embedded audio and DSP.", headline: "Clean audio, designed in hardware" },
  { id: "agritech", title: "AgriTech", body: "Low-power monitoring for farms and outdoor sites with little or no Wi-Fi.", headline: "Sensing that works out in the field" },
];

export const strengths = [
  ["01", "Ultra-low power", "Designing around the current budget so batteries last."],
  ["02", "Miniaturisation", "Fitting radios, sensors and compute into very little space."],
  ["03", "Complex RF", "Antenna design and tuning for links that hold up outside the lab."],
];

export const tech = ["Nordic nRF", "STM32", "ESP32", "Raspberry Pi", "Microchip", "Arduino", "PlatformIO", "MATLAB", "Python", "Bluetooth LE", "Wi-Fi", "GPS / GNSS", "NFC", "MQTT", "Android"];

export const phases = [
  ["Scope", "Agree what the device must do and what it must not."],
  ["Design", "Architecture, schematics, layout and firmware plan."],
  ["Prototype", "Real boards on the bench."],
  ["Validate", "Test against the scope and fix what fails."],
  ["Manufacture", "Managed production through to delivered units."],
];

export const faqs = [
  ["What does Adagard do?", "Electronics and software product development: PCB design, firmware, sensor fusion, apps, dashboards and managed manufacturing."],
  ["Do you do just the PCB, or the whole product?", "Either. Take one service or the whole path from scope to manufacture."],
  ["What is Aegis?", "A medical wearable we are developing. We are not sharing details yet."],
  ["Do you sign NDAs?", "Yes. We sign a mutual NDA before you share anything sensitive."],
  ["Who owns the intellectual property?", "You do. Design files and source code for your product are handed over once invoices are settled."],
  ["What do projects cost, and how long do they take?", "We quote a fixed price per phase. A first prototype typically takes 8 to 12 weeks, depending on complexity."],
  ["Where are you based?", "Our engineering team is in Colombo, and we work with clients remotely."],
  ["Do you handle certification (CE, FCC, medical)?", "We design with certification requirements in mind and prepare the documentation a test lab needs."],
  ["How do we start?", "Email contact@adagard.com with a short description of your device."],
];

// SAMPLE CONTENT: invented numbers, names, quotes and case studies. While true, the site asks search engines not to index it.
// Replace with real facts before launch, then set to false.
export const SAMPLE_CONTENT = true;
export const stats: [number, string, string][] = [[5, "+", "Years active"], [12, "", "Countries served"], [40, "+", "Projects delivered"], [6, "", "Industries"]];
export const clients = ["Northwind Labs", "Contoso Health", "Fabrikam Motion", "Tailspin Field"];
export const testimonials = [{"quote": "They turned a breadboard idea into a board we could actually manufacture.", "by": "Amara Silva", "company": "Northwind Labs"}, {"quote": "Clear scope, honest updates and a prototype that did what we asked.", "by": "Daniel Reyes", "company": "Fabrikam Motion"}, {"quote": "The firmware work roughly doubled the time between charges.", "by": "Priya Nair", "company": "Contoso Health"}, {"quote": "One team for the board, the app and the dashboard saved us months.", "by": "Jonas Berg", "company": "Tailspin Field"}];
export const projects = [
  {"id": "motion-wearable", "title": "Motion-tracking wearable", "sector": "Sports", "body": "A strap-on sensor that turns movement into live training metrics.", "challenge": "Coaches needed reliable velocity data from a device small enough to forget.", "approach": "A compact BLE board, IMU fusion and a companion app, tuned together.", "result": "Stable live metrics through a full training session on one charge.", "stack": "nRF52, IMU, BLE, Flutter"},
  {"id": "long-range-tracker", "title": "Long-range asset tracker", "sector": "Trackers & IoT", "body": "A small tracker that reports from sites without Wi-Fi.", "challenge": "Assets moved across large sites with patchy coverage.", "approach": "GNSS with a sub-GHz link, a tuned antenna and aggressive sleep modes.", "result": "Weeks of operation between charges at the agreed reporting interval.", "stack": "STM32WL, GNSS, LoRa"},
  {"id": "rotation-sensor", "title": "Rotation sensing module", "sector": "Industrial", "body": "Precise angle and rate measurement from affordable sensors.", "challenge": "A magnetically noisy site made off-the-shelf readings drift.", "approach": "Kalman filtering, bias tracking and a calibration routine on the bench.", "result": "Readings stayed stable across temperature and vibration tests.", "stack": "STM32, IMU, MATLAB, C++"},
  {"id": "breathing-monitor", "title": "Breathing-pattern research monitor", "sector": "Wearables & Health", "body": "A research wearable that records chest movement over long sessions.", "challenge": "Researchers needed clean signals without restricting the wearer.", "approach": "Soft mounting, a low-noise analog front end and on-device filtering.", "result": "Usable recordings across seated and walking trials.", "stack": "nRF52, strain sensing, Python"},
  {"id": "field-monitor", "title": "Field condition monitor", "sector": "AgriTech", "body": "A battery node that watches conditions on a remote farm.", "challenge": "No mains power and no network near the measurement points.", "approach": "Sealed enclosure, sub-GHz radio and a simple dashboard with alerts.", "result": "A full season of readings with one mid-season battery check.", "stack": "ESP32, LoRa, MQTT"},
  {"id": "effects-pedal", "title": "Analog effects pedal", "sector": "Audio", "body": "A manufacturable pedal with a quiet signal path.", "challenge": "The hand-built prototype was noisy and hard to assemble.", "approach": "Ground plane redesign, filtered power and layout for assembly.", "result": "A lower noise floor and a board that goes through standard assembly.", "stack": "Analog, KiCad"},
  {"id": "machine-controller", "title": "Machine motion controller", "sector": "Industrial", "body": "Closed-loop control for a precision actuator.", "challenge": "The existing controller overshot and lost position under load.", "approach": "Encoder feedback, a tuned control loop and isolated power stages.", "result": "Repeatable positioning within the tolerance agreed at scope.", "stack": "STM32, FreeRTOS"},
  {"id": "fleet-dashboard", "title": "Device fleet dashboard", "sector": "Trackers & IoT", "body": "One web view of every deployed unit.", "challenge": "Support could not tell which devices were offline or why.", "approach": "A telemetry pipeline, health rules and role-based access.", "result": "Faults are visible before the customer reports them.", "stack": "MQTT, Python, React"},
  {"id": "training-drone", "title": "Educational drone platform", "sector": "Sports", "body": "A programmable flight board for learning control.", "challenge": "Students needed hardware that survives mistakes.", "approach": "A custom flight controller with safe limits and a block-based app.", "result": "Classroom-ready kits with replaceable parts.", "stack": "ESP32, IMU, Android"},
];
export const posts = [
  {"title": "Designing a sub-GHz PCB antenna", "body": "At sub-GHz frequencies the antenna competes with the enclosure for space.", "text": ["At sub-GHz frequencies the antenna competes with the enclosure for space.", "Treat the ground plane as half of the antenna and reserve keep-out area before placing parts.", "Always leave footprints for a matching network and tune in the final enclosure."]},
  {"title": "Choosing a balun for a sub-GHz radio", "body": "A balun joins a differential radio pin pair to a single-ended antenna path.", "text": ["A balun joins a differential radio pin pair to a single-ended antenna path.", "Discrete parts are cheap and tunable. Integrated devices are smaller and more repeatable.", "Follow the radio vendor's reference layout closely before changing values."]},
  {"title": "Questions to ask a firmware partner", "body": "Good firmware work is judged at handover, not at the demo.", "text": ["Good firmware work is judged at handover, not at the demo.", "Ask who owns the source, how builds are reproduced and how updates reach devices.", "Ask to see how they test power consumption and failure recovery."]},
  {"title": "Why small antennas need a counterpoise", "body": "An antenna needs two halves, and in small devices the second half is the board.", "text": ["An antenna needs two halves, and in small devices the second half is the board.", "A short or broken ground plane shifts resonance and lowers efficiency.", "Measure with the battery and cables in place, because they become part of it."]},
  {"title": "PCB design for drones", "body": "Weight, vibration and motor noise shape every decision.", "text": ["Weight, vibration and motor noise shape every decision.", "Keep high-current paths short and away from sensors and the GNSS antenna.", "Isolate the IMU mechanically and filter its supply."]},
  {"title": "Designing boards to pass EMC testing", "body": "Most failures trace back to return paths and switching regulators.", "text": ["Most failures trace back to return paths and switching regulators.", "Choose the stackup first and keep an unbroken ground reference under fast signals.", "Pre-scan early, when a layout change is still cheap."]},
  {"title": "GPS tracker hardware choices", "body": "The reporting interval sets the battery, radio and module choices.", "text": ["The reporting interval sets the battery, radio and module choices.", "Give the GNSS antenna a clear sky view and keep noisy parts away from it.", "Store fixes locally so a lost link does not lose data."]},
  {"title": "Impedance matching on RF boards", "body": "Matching moves power into the antenna instead of reflecting it.", "text": ["Matching moves power into the antenna instead of reflecting it.", "Place a pi network footprint close to the feed even if you start with a zero-ohm link.", "Measure, adjust one part at a time and record each result."]},
  {"title": "IMU sensor fusion for motion tracking", "body": "Gyroscopes drift and accelerometers are noisy, so neither is enough alone.", "text": ["Gyroscopes drift and accelerometers are noisy, so neither is enough alone.", "Complementary, Madgwick and Kalman filters trade cost against accuracy.", "Position from an IMU alone degrades fast. Plan an external reference."]},
  {"title": "Building a LoRaWAN device", "body": "LoRa is the radio modulation and LoRaWAN is the network protocol on top.", "text": ["LoRa is the radio modulation and LoRaWAN is the network protocol on top.", "Airtime and duty cycle limits decide how often you can transmit.", "Pick the device class from how quickly it must receive commands."]},
  {"title": "Low-power design for battery devices", "body": "Write the energy budget before the schematic.", "text": ["Write the energy budget before the schematic.", "Sleep current usually leaks through pull-ups, regulators and idle sensors.", "Measure on real hardware, across a full reporting cycle."]},
  {"title": "Matching network tuning with a NanoVNA", "body": "A vector network analyser shows how much signal the antenna sends back.", "text": ["A vector network analyser shows how much signal the antenna sends back.", "Calibrate at the point where you measure, or the numbers mislead you.", "Aim for a good match across the band you use, not one sharp dip."]},
  {"title": "Measuring a small antenna", "body": "The test cable can radiate and change the result.", "text": ["The test cable can radiate and change the result.", "Use a ferrite choke and keep the cable away from the antenna.", "Repeat the measurement and distrust a value that moves when you touch the lead."]},
  {"title": "What drives the cost of PCB design", "body": "Cost follows layer count, density, RF content and testing.", "text": ["Cost follows layer count, density, RF content and testing.", "A clear written scope removes the most expensive rework.", "Ask what a quote includes: files, revisions, bring-up and support."]},
  {"title": "STM32WL and LoRa design", "body": "The STM32WL puts a microcontroller and sub-GHz radio in one package.", "text": ["The STM32WL puts a microcontroller and sub-GHz radio in one package.", "Choose the low or high power output path early, as their matching differs.", "Budget current for the radio, the crystal and every peripheral."]},
  {"title": "An antenna tuning procedure, step by step", "body": "Calibrate, measure the bare antenna, then design the match.", "text": ["Calibrate, measure the bare antenna, then design the match.", "Solder one change at a time and save each trace.", "Finish in the final enclosure, held the way a user holds it."]},
].map((p) => ({ id: p.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"), ...p }));
