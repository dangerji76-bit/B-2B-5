export const ARTICLES_DATA = [
  {
    id: 'canon-1',
    slug: 'canon-pixma-wifi-configuration-guide',
    brand: 'Canon',
    category: 'Wi-Fi configuration',
    models: ['PIXMA G3010', 'PIXMA TS3520', 'PIXMA MG3620', 'MAXIFY MB2720'],
    errorCodes: ['3441', '3440'],
    title: 'How to Connect a Canon PIXMA Printer to Wi-Fi (Standard & WPS Methods)',
    summary:
      'Step-by-step educational guide to connecting your Canon inkjet printer to a 2.4 GHz wireless home network on Windows 11 or macOS.',
    lastUpdated: 'December 2026',
    readTime: '5 min read',
    isPopular: true,
    introduction:
      'Connecting your Canon PIXMA printer to a wireless network allows you to print documents and photos from laptops and mobile devices without a USB cable. Most home Canon printers operate on the 2.4 GHz Wi-Fi band.',
    problemExplanation:
      'During initial setup or after changing a router password, the Canon wireless lamp may blink continuously or display connection codes such as 3440 or 3441.',
    possibleCauses: [
      'The router is broadcasting only on a 5 GHz band, which many entry-level inkjet printers do not support.',
      'An incorrect Wi-Fi passphrase was entered during wireless setup.',
      'The printer is placed too far from the wireless router or near thick walls.',
    ],
    steps: [
      'Confirm your wireless router has a 2.4 GHz network active and note the exact network name (SSID) and password.',
      'Power on your Canon printer and ensure the power lamp is solid.',
      'For WPS routers: Hold the Wi-Fi button on the printer until the lamp flashes, then press the WPS button on your router within 2 minutes.',
      'For standard setup: Download the official Canon setup utility from canon.com, choose Wireless LAN Connection, and follow the prompts.',
      'Print a Network Configuration Page from the printer maintenance menu to confirm an IP address is assigned.',
    ],
    safetyPrecautions: [
      'Only download Canon setup utilities directly from the official canon.com support portal.',
      'Never share your Wi-Fi password with unverified websites or callers.',
    ],
    officialUrl: 'https://canon.com',
    officialLinkText: 'Visit Official Canon Support Portal',
  },
  {
    id: 'canon-2',
    slug: 'canon-nozzle-check-and-printhead-cleaning',
    brand: 'Canon',
    category: 'Nozzle check',
    models: ['PIXMA G2010', 'PIXMA G3020', 'PIXMA TR4720', 'PIXMA IP8720'],
    errorCodes: ['1401', '1403', 'B200'],
    title: 'How to Run a Canon Nozzle Check and Safely Clean Clogged Printheads',
    summary:
      'Learn how to diagnose missing colors, horizontal white streaks, and faded text using built-in Canon maintenance tools.',
    lastUpdated: 'December 2026',
    readTime: '6 min read',
    isPopular: true,
    introduction:
      'When an inkjet printer sits unused for several weeks, ink inside the microscopic printhead nozzles can dry out. Running a nozzle check pattern lets you inspect ink flow before printing full pages.',
    problemExplanation:
      'Prints show horizontal white streaks, missing black text, or shifted colors.',
    possibleCauses: [
      'Dried ink residue blocking printhead nozzles due to infrequent printing.',
      'Empty ink cartridges or air bubbles inside MegaTank ink tubes.',
      'Protective orange tape was not completely removed from a new cartridge.',
    ],
    steps: [
      'Load a sheet of plain A4 or Letter paper into the paper tray.',
      'On Windows 11, open Settings > Bluetooth & devices > Printers & scanners, select your Canon printer, and click Printing preferences.',
      'Open the Maintenance tab, select Nozzle Check, and click Print Check Pattern.',
      'If lines are broken or missing, run Standard Cleaning before trying Deep Cleaning.',
      'Print a second nozzle check pattern after cleaning finishes to confirm improvement.',
    ],
    safetyPrecautions: [
      'Limit Deep Cleaning to two attempts per session because it consumes extra ink.',
      'Turn off the printer using its physical Power button so the printhead caps properly.',
    ],
    officialUrl: 'https://canon.com',
    officialLinkText: 'Visit Official Canon Maintenance Manuals',
  },
  {
    id: 'canon-3',
    slug: 'canon-error-code-5100-and-paper-jam-guide',
    brand: 'Canon',
    category: 'Error code explanations',
    models: ['PIXMA MG2522', 'PIXMA TS5320', 'PIXMA E470', 'PIXMA G1010'],
    errorCodes: ['5100', '1300', '6000'],
    title: 'Understanding Canon Error Code 5100 and Paper Jam Solutions',
    summary:
      'Educational explanation of Canon carriage obstruction errors (5100) and safe methods to clear jammed paper fragments.',
    lastUpdated: 'December 2026',
    readTime: '4 min read',
    isPopular: false,
    introduction:
      'Canon error code 5100 indicates a printhead carriage obstruction, meaning the cartridge holder cannot move freely across the rail.',
    problemExplanation:
      'The printer stops mid-job, flashes the orange alarm light, and displays Support Code 5100 or 1300.',
    possibleCauses: [
      'A small torn scrap of jammed paper is blocking the carriage path.',
      'Orange protective packaging tape remains inside a newly unboxed printer.',
      'Dust or smudges on the clear plastic encoder strip behind the carriage.',
    ],
    steps: [
      'Turn off the printer and unplug the power cord from the electrical outlet before opening covers.',
      'Open the cartridge access cover and use a flashlight to inspect both sides of the carriage path.',
      'Pull any jammed paper slowly in the direction of normal paper feed using both hands.',
      'Check that ink cartridges are clicked firmly into their slots.',
      'Close the cover, plug the power cord back in, and power on the printer.',
    ],
    safetyPrecautions: [
      'Always unplug the AC power cable before reaching inside the printer mechanism.',
      'Do not touch or pull the clear plastic timing strip behind the ink carriage.',
    ],
    officialUrl: 'https://canon.com',
    officialLinkText: 'Visit Official Canon Error Code Reference',
  },
  {
    id: 'hp-1',
    slug: 'hp-printer-offline-windows-11-troubleshooting',
    brand: 'HP',
    category: 'Printer offline troubleshooting',
    models: ['HP DeskJet 2755e', 'HP ENVY 6055e', 'HP OfficeJet Pro 9015e', 'HP LaserJet M209dw'],
    errorCodes: ['Offline', '0x6100004a'],
    title: 'Why Your HP Printer Says "Offline" on Windows 11 and How to Fix It',
    summary:
      'Understand why Windows 11 marks network printers as offline and follow safe steps to restore communication.',
    lastUpdated: 'December 2026',
    readTime: '5 min read',
    isPopular: true,
    introduction:
      'Seeing an "Offline" status in Windows 11 usually means a mismatch between the IP address Windows expects and the IP address your router assigned to the printer.',
    problemExplanation:
      'Print jobs sit stuck in the Windows print queue while the printer screen shows it is powered on and connected to Wi-Fi.',
    possibleCauses: [
      'Your Wi-Fi router restarted and assigned a new dynamic IP address to the HP printer.',
      'Windows created a WSD port that lost synchronization.',
      'The "Use Printer Offline" option was accidentally toggled in the print queue.',
      'The Windows Print Spooler background service stalled.',
    ],
    steps: [
      'Verify the blue wireless light on your HP printer is solid and print a Wireless Network Test Report.',
      'On Windows 11, open Settings > Bluetooth & devices > Printers & scanners and select your HP printer.',
      'Click Open print queue, open the Printer menu, and ensure "Use Printer Offline" and "Pause Printing" are unchecked.',
      'Press Win + R, type services.msc, right-click Print Spooler, and choose Restart.',
      'Assign a Manual IP address via the printer Embedded Web Server so the IP address stays permanent.',
    ],
    safetyPrecautions: [
      'Only access your printer Embedded Web Server using its local IP address on your home network.',
      'Download HP drivers only from the official hp.com website.',
    ],
    officialUrl: 'https://hp.com',
    officialLinkText: 'Visit Official HP Support & Drivers',
  },
  {
    id: 'hp-2',
    slug: 'hp-wireless-setup-and-driver-installation',
    brand: 'HP',
    category: 'Wireless configuration',
    models: ['HP Smart Tank 5101', 'HP DeskJet 4155e', 'HP LaserJet Pro MFP 4101fdw'],
    errorCodes: ['OW_4XX', 'UA_200'],
    title: 'HP Wireless Configuration & Clean Driver Installation on Windows 11',
    summary:
      'A clear educational walkthrough for setting up Wi-Fi Direct, standard router connections, and official HP drivers.',
    lastUpdated: 'December 2026',
    readTime: '6 min read',
    isPopular: false,
    introduction:
      'Proper driver installation ensures Windows 11 recognizes two-sided duplex printing, ink level reporting, and flatbed scanning features.',
    problemExplanation:
      'Windows installs a basic generic driver that limits print quality options, or the printer fails to appear during wireless setup.',
    possibleCauses: [
      'The printer Wi-Fi setup mode timed out after two hours.',
      'An active VPN on your Windows 11 PC is blocking local network discovery.',
      'Conflicting printer drivers remain from an older installation.',
    ],
    steps: [
      'Temporarily pause any active VPN software on your Windows 11 computer during printer discovery.',
      'Restore network defaults on the HP printer if setup mode expired.',
      'Visit hp.com, enter your exact HP model number, and download the official Windows 11 driver package.',
      'Run the installer and select Wireless Network when asked to choose a connection type.',
      'Print a test page once installation finishes to confirm communication.',
    ],
    safetyPrecautions: [
      'Verify you are on hp.com before downloading any installation software.',
      'Do not connect a USB cable until the installer specifically instructs you to do so.',
    ],
    officialUrl: 'https://hp.com',
    officialLinkText: 'Visit Official HP Software Download Page',
  },

  {
    id: 'epson-1',
    slug: 'epson-ecotank-ink-tank-maintenance-guide',
    brand: 'Epson',
    category: 'Ink tank maintenance',
    models: ['EcoTank ET-2800', 'EcoTank ET-3850', 'EcoTank L3250', 'EcoTank L3210'],
    errorCodes: ['E-11', 'W-01'],
    title: 'Epson EcoTank Maintenance Best Practices: Ink Levels, Air Bubbles & Longevity',
    summary:
      'Essential care tips for Epson EcoTank owners to prevent air locks in ink tubes and maintain sharp print quality.',
    lastUpdated: 'December 2026',
    readTime: '5 min read',
    isPopular: true,
    introduction:
      'Epson EcoTank printers use refillable high-capacity reservoirs instead of disposable cartridges. Keeping proper ink levels inside these tanks prevents air from entering the internal delivery tubes.',
    problemExplanation:
      'Running an EcoTank when a tank drops below the lower minimum line can draw air into the ink lines, causing blank pages or white streaks.',
    possibleCauses: [
      'Printing after the ink level fell below the bottom line on the front tank window.',
      'Moving the printer without locking the ink supply valve on supported models.',
      'Leaving the printer unused for more than three weeks without printing a test page.',
    ],
    steps: [
      'Inspect the four ink tank windows on the front of your Epson EcoTank every few weeks.',
      'Refill any color tank before it drops below the bottom line using genuine keyed Epson ink bottles.',
      'Update the ink level status in the printer Maintenance menu or Epson Status Monitor after refilling.',
      'Print a small color page once every 10 to 14 days to keep the printhead nozzles hydrated.',
      'If air entered the tubes, run a Nozzle Check followed by a standard Head Cleaning cycle.',
    ],
    safetyPrecautions: [
      'Keep the printer upright on a flat surface; tilting an EcoTank can cause ink leakage.',
      'Use only ink bottles formulated for your specific EcoTank model series.',
    ],
    officialUrl: 'https://epson.com',
    officialLinkText: 'Visit Official Epson EcoTank Support',
  },
  {
    id: 'epson-2',
    slug: 'epson-head-cleaning-and-paper-jam-solutions',
    brand: 'Epson',
    category: 'Head cleaning',
    models: ['EcoTank ET-2850', 'WorkForce WF-2930', 'EcoTank L3150'],
    errorCodes: ['E-01', '0x97'],
    title: 'Epson Head Cleaning & Safe Paper Jam Removal Step-by-Step',
    summary:
      'Learn how to run Epson printhead cleaning cycles properly and remove jammed paper without damaging feed rollers.',
    lastUpdated: 'December 2026',
    readTime: '5 min read',
    isPopular: false,
    introduction:
      'Epson printers include built-in Nozzle Check and Head Cleaning utilities accessible both from the printer LCD screen and from Windows 11 Printing Preferences.',
    problemExplanation:
      'Horizontal white lines appear across photos, or the printer stops with a paper jam alert inside the rear feed or output slot.',
    possibleCauses: [
      'Curled, damp, or overly thick paper loaded into the rear feeder.',
      'Paper guides pushed too tightly against the stack, causing skew.',
      'Clogged nozzles from infrequent use.',
    ],
    steps: [
      'For paper jams: Turn off the printer, open the rear paper feed cover and scanner unit, and gently pull jammed paper out without tearing it.',
      'Fan the paper stack before reloading and slide the edge guides snugly against the paper without bending it.',
      'For print quality issues: Open Printing Preferences on Windows 11, click the Maintenance tab, and run Nozzle Check.',
      'If gaps appear in the test lines, click Head Cleaning and allow the cycle to finish.',
      'Wait 10 minutes after two cleaning cycles so ink settles before running another test.',
    ],
    safetyPrecautions: [
      'Never use sharp tweezers or metal tools to pry paper out of Epson feed rollers.',
      'Avoid running Power Cleaning repeatedly unless instructed by official Epson documentation.',
    ],
    officialUrl: 'https://epson.com',
    officialLinkText: 'Visit Official Epson Support Portal',
  },
];
