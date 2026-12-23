import type { Article } from "./articles";

/**
 * Six diagnostic guides from TWW's October 2026 editorial backlog.
 * Each guide is symptom-specific, source-led and connected to an existing topic cluster.
 */
export const octoberTechGuides: Article[] = [
  {
    id: "wifi-keeps-disconnecting",
    slug: "windows-11-wifi-keeps-disconnecting",
    title: "Windows 11 Wi-Fi Keeps Disconnecting: Find the Real Cause",
    seoTitle: "Windows 11 Wi-Fi Keeps Disconnecting? Fix",
    dek: "Find out whether recurring Wi-Fi drops follow your Windows PC, the signal environment or the router before changing drivers or resetting the network.",
    metaDescription: "Windows 11 Wi-Fi keeps disconnecting? Isolate PC, signal, router and driver causes with a safe, step-by-step diagnostic workflow.",
    excerpt: "First establish whether other devices disconnect at the same time. If only one PC drops, investigate its wireless adapter and driver; if several devices drop together, start with the access point, router or internet service.",
    category: "Windows",
    subcategory: "Networking",
    authorId: "imranNatiq",
    publishedAt: "2026-10-21",
    updatedAt: "2026-10-21",
    readingTime: 10,
    tags: ["Windows 11", "Windows 10", "Wi-Fi", "Wireless Adapter", "Router", "Connection Drops", "Networking", "Troubleshooting"],
    appliesTo: ["Windows 11", "Windows 10"],
    relatedArticles: ["windows-wifi-diagnosis", "windows-dns-not-working", "windows-troubleshooting-universal"],
    contentRole: "cluster",
    pillarPath: "/windows-troubleshooting-complete-guide",
    searchIntent: "informational",
    testing: "This is a diagnostic workflow, not a claim that one setting fixes every adapter. Driver behavior, router firmware, radio conditions and power options vary by model. Change one variable at a time and compare the same location and workload before drawing a conclusion.",
    content: [
      {
        heading: "Start with the pattern, not a network reset",
        paragraphs: [
          "A Wi-Fi connection that repeatedly disconnects is different from a connection that stays connected but cannot reach the internet. Repeated drops can come from the PC, wireless adapter, driver, signal environment, access point, router or a wider service interruption. The quickest route is to find out what changes when the failure happens.",
          "Before changing anything, note the time of a drop, whether the Wi-Fi icon changes, whether reconnecting happens automatically, and whether a video call or download is interrupted. If the problem began after a driver, Windows, router or power-setting change, record that too."
        ],
        table: {
          caption: "Use the symptom pattern to choose the first test",
          headers: ["What you observe", "What it may indicate", "Safest next test"],
          rows: [
            ["Several devices disconnect together", "Router, access point, power or ISP issue", "Check router status and test another device when the network returns."],
            ["Only one Windows PC disconnects", "Adapter, driver, configuration or device-specific interference", "Test the PC on a different trusted Wi-Fi network."],
            ["Drops happen mostly far from the router", "Weak signal, interference or roaming behavior", "Repeat the test close to the access point."],
            ["Drops mainly on battery power", "A power profile or adapter power behavior may be involved", "Compare on AC power, then inspect the adapter's supported power options."],
            ["Wi-Fi remains connected but websites fail", "DNS, gateway, VPN, proxy or upstream internet problem", "Use the connected-but-no-internet guide linked below."]
          ]
        }
      },
      {
        heading: "Determine whether the fault follows the PC or the network",
        paragraphs: [
          "Run two controlled comparisons. First, check whether a phone or another computer loses Wi-Fi at the same moment. Second, connect the affected PC to a different trusted network, such as a personal mobile hotspot if available. Do not use an unfamiliar open network for sensitive activity.",
          "If the PC stays stable on another network, the original router, signal conditions or network configuration becomes a stronger suspect. If the PC disconnects on multiple unrelated networks, focus on the laptop's wireless adapter, driver, power behavior or hardware. Neither result proves a single cause, but both narrow the search.",
          "Repeat the same test near the router and at the usual problem location. A stable connection near the access point but recurring drops in one room point toward signal coverage, interference, walls or band/roaming behavior rather than a Windows-wide fault."
        ],
        steps: [
          "Record whether other devices drop at the same time.",
          "Test the Windows PC near the router.",
          "Test the same PC on a second trusted network if possible.",
          "Compare behavior on AC power and battery if the drops appear power-related.",
          "Keep a note of the one variable changed between each test."
        ]
      },
      {
        heading: "Inspect the Windows wireless adapter and driver",
        paragraphs: [
          "Open Device Manager and expand Network adapters to identify the exact wireless adapter model. Record the driver provider, date and version from the adapter's Properties window before updating it. A generic name or an old date alone does not prove that a driver is faulty.",
          "Install drivers through Windows Update or the official support page for the exact laptop or adapter model. Avoid third-party driver-updater utilities, which can supply mismatched packages. If the drops began immediately after a driver update and the Roll Back Driver option is available, compare the previous driver under the same conditions before trying other changes.",
          "Power-saving behavior deserves attention only when the pattern supports it, such as drops that occur on battery or after idle periods. Some adapter properties and power options differ by driver and Windows build. Change a setting only if it exists on the device, record its original value, and restore it if the behavior does not improve."
        ],
        bullets: [
          "If the Wi-Fi adapter disappears from Device Manager, check for a disabled device, firmware toggle, driver failure or hardware fault.",
          "If the issue started after a Windows update, use the supported driver rollback or OEM troubleshooting path rather than downloading a random older driver.",
          "If multiple unrelated networks fail and the adapter repeatedly resets, preserve the event times and adapter details for further diagnosis."
        ],
        relatedLinks: [
          { label: "Windows says connected but has no internet", href: "/windows-11-wifi-connected-no-internet", description: "Use this when the connection stays up but internet access fails." },
          { label: "Windows 11 network adapter reset guide", href: "/windows-11-network-adapter-reset-guide", description: "Understand the effect of a network reset before using it." }
        ]
      },
      {
        heading: "Check signal, router behavior and interference",
        paragraphs: [
          "Place the router in an open, elevated position when practical and test close to it before changing advanced settings. Walls, metal objects, nearby electronics and crowded radio channels can affect reliability. A stronger signal is useful evidence, but signal bars do not measure every aspect of link quality.",
          "If the router broadcasts separate 2.4 GHz and 5 GHz networks, test each band where available and supported. The 2.4 GHz band can reach farther but may be more crowded; 5 GHz can offer more capacity at shorter range. The best result depends on the building, router, client adapter and local radio environment.",
          "Restart the router only after noting its current status and checking whether other devices are affected. Review the router manufacturer's documentation before changing channel, channel width, firmware or security mode. There is no universal channel setting that improves every network, and router changes can disrupt other household devices."
        ]
      },
      {
        heading: "When to use a network reset",
        paragraphs: [
          "A Windows network reset is a later step, not the first diagnostic action. It removes and reinstalls network adapters and returns networking components to default settings. It can require reconfiguring VPN software, virtual switches or other network tools, and may change saved network configuration.",
          "Use it only after controlled tests and targeted adapter troubleshooting have failed, and after you have recorded any settings you need to restore. If other devices are dropping too, resetting Windows is unlikely to repair a router or provider fault.",
          "If drops continue across multiple known-good networks with current, model-correct drivers, document the adapter model, driver version and failure pattern. A hardware check may be more useful than repeatedly resetting the same configuration."
        ],
        relatedLinks: [
          { label: "Windows DNS troubleshooting", href: "/windows-11-dns-not-working-how-to-fix", description: "Use when the Wi-Fi link stays connected but name lookups fail." },
          { label: "Complete Windows troubleshooting guide", href: "/windows-troubleshooting-complete-guide", description: "Follow the broader low-risk diagnostic workflow." }
        ]
      }
    ],
    sources: [
      { label: "Microsoft Support: Fix Wi-Fi connection issues in Windows", url: "https://support.microsoft.com/en-us/windows/fix-wi-fi-connection-issues-in-windows-9424a1f7-6a3b-65a6-4d78-7f07eee84d2c" },
      { label: "Intel: Wireless adapter keeps disconnecting (Intel adapters)", url: "https://www.intel.com/content/www/us/en/support/articles/000088581.html" },
      { label: "Microsoft Support: Update drivers through Device Manager", url: "https://support.microsoft.com/en-us/windows/update-drivers-through-device-manager-in-windows-ec62f46c-ff14-c91d-eead-d7126dc1f7b6" }
    ],
    faq: [
      { question: "Why does my Windows 11 laptop keep disconnecting from Wi-Fi while other devices work?", answer: "That pattern makes a laptop-specific adapter, driver, power or compatibility issue more likely. Test the laptop on another trusted network and compare behavior close to the router before changing drivers." },
      { question: "Should I disable Wi-Fi adapter power saving?", answer: "Not automatically. First confirm that drops correlate with battery power or idle periods. If a relevant power option exists, record the original setting and compare one change at a time." },
      { question: "Will a network reset fix repeated Wi-Fi disconnects?", answer: "It can help with some Windows configuration problems, but it will not fix weak signal, router faults or a failing adapter. Use it after simpler isolation tests and be prepared to reconfigure VPNs or virtual networking." }
    ],
    howTo: {
      name: "Diagnose recurring Wi-Fi disconnects in Windows",
      steps: [
        "Check whether other devices disconnect at the same time.",
        "Test the affected PC close to the router and on another trusted network.",
        "Record the wireless adapter model and driver details in Device Manager.",
        "Use Windows Update or the device manufacturer's official driver for the exact model.",
        "Change router or power settings only after recording a baseline and changing one variable at a time."
      ]
    }
  },
  {
    id: "black-screen-after-login",
    slug: "windows-11-black-screen-after-login",
    title: "Windows 11 Black Screen After Login: Safe Troubleshooting",
    seoTitle: "Windows 11 Black Screen After Login: Fix",
    dek: "Recover a black or blank desktop after signing in to Windows by checking display output, the Windows shell and recent driver changes before attempting a reset.",
    metaDescription: "Windows 11 shows a black screen after login? Check display output, Explorer, graphics drivers and recovery options in a safe order.",
    excerpt: "A black desktop after sign-in does not automatically mean Windows is corrupted. Check whether the keyboard shortcuts, security screen or Task Manager still work, then choose the next step based on that evidence.",
    category: "Windows",
    subcategory: "Startup and display",
    authorId: "imranNatiq",
    publishedAt: "2026-10-21",
    updatedAt: "2026-10-21",
    readingTime: 11,
    tags: ["Windows 11", "Windows 10", "Black Screen", "Explorer.exe", "Display Driver", "Safe Mode", "Windows Recovery", "Troubleshooting"],
    appliesTo: ["Windows 11", "Windows 10"],
    relatedArticles: ["windows-wont-start", "windows-unknown-device", "windows-troubleshooting-universal"],
    contentRole: "cluster",
    pillarPath: "/windows-troubleshooting-complete-guide",
    searchIntent: "informational",
    testing: "The correct path depends on whether Windows sign-in completed and whether the security screen or Task Manager responds. Display drivers, multi-monitor configurations, profile problems and incomplete updates can look similar; do not assume one cause from a black screen alone.",
    content: [
      {
        heading: "Identify which black-screen symptom you have",
        paragraphs: [
          "This guide is for a screen that becomes black or blank after you sign in to Windows. A monitor showing No signal before the Windows sign-in screen is a different fault path, and a black screen containing a stop code should be handled as a crash rather than a stalled desktop.",
          "If Windows is installing an update or the storage activity indicator suggests work is continuing, give the computer time before forcing it off. If the screen remains black and the system is responsive, use the least disruptive checks first."
        ],
        table: {
          caption: "Choose a safe next test based on what still responds",
          headers: ["Symptom", "What it may suggest", "First action"],
          rows: [
            ["Black screen with a cursor", "Windows shell or graphics-driver issue", "Try the graphics reset shortcut and Ctrl+Alt+Delete."],
            ["Security screen opens", "Windows session is running at least partially", "Open Task Manager and check whether the desktop shell can start."],
            ["External monitor works, laptop panel does not", "Panel, display routing or graphics configuration", "Check projection mode and model-specific display support."],
            ["No signal before Windows loads", "Monitor, cable, GPU or failed POST", "Use the separate no-display hardware guide."],
            ["Stop code or repeated restart", "System crash, driver or hardware error", "Record the exact stop code and follow crash recovery guidance."]
          ]
        }
      },
      {
        heading: "Try the low-risk display checks first",
        paragraphs: [
          "Press Windows + Ctrl + Shift + B once. On supported Windows systems, this requests a graphics-driver reset; the screen may flicker or you may hear a beep. It is a test, not proof that the driver is the cause. Wait a few seconds and observe whether the desktop returns.",
          "Press Windows + P, then select a display option with the arrow keys and Enter if the display-projection panel is active. An incorrect projection mode can send the desktop to a disconnected monitor. If you use a dock or multiple displays, disconnect unnecessary display devices and test one known-good monitor or cable where practical.",
          "Try Ctrl + Alt + Delete. If the Windows security screen appears, use its power options to restart normally if needed. The fact that this screen appears suggests the machine is responding, but it does not by itself establish whether the issue is Explorer, the graphics stack, a profile or a background application."
        ],
        steps: [
          "Wait briefly if an update or first sign-in may still be finishing.",
          "Try Windows + Ctrl + Shift + B once and observe the result.",
          "Check projection mode and test a known-good external display if available.",
          "Open Ctrl + Alt + Delete and see whether the security screen responds."
        ]
      },
      {
        heading: "Use Task Manager to test the Windows desktop shell",
        paragraphs: [
          "If Ctrl + Alt + Delete works, choose Task Manager. If Task Manager opens, select Run new task, enter explorer.exe and confirm. If the taskbar, desktop icons and file explorer return, the Windows shell may not have started correctly in that session.",
          "This is a targeted test, not a universal repair. If Explorer was already running, repeatedly launching more copies is not useful. If Task Manager does not open or Explorer fails again, continue to the recovery and driver checks rather than deleting system files or running an opaque fix script.",
          "If only one Windows account is affected, the issue may be tied to that profile or its startup applications. Do not delete the profile as a first response. Protect any unbacked-up files and use Microsoft's supported account-recovery guidance if Windows reports a temporary or damaged profile."
        ],
        relatedLinks: [
          { label: "Windows 11 will not start", href: "/windows-11-wont-start-troubleshooting", description: "Use when Windows cannot reliably reach sign-in or repeatedly enters recovery." },
          { label: "Unknown device and driver troubleshooting", href: "/windows-11-unknown-device-device-manager", description: "Find the exact device and driver when evidence points to a device problem." }
        ]
      },
      {
        heading: "Use Safe Mode or roll back a recent display change",
        paragraphs: [
          "If the black screen began immediately after a graphics-driver, Windows update, display utility or startup application change, use that timing as a clue. When the sign-in screen is available, hold Shift while selecting Restart to enter Windows Recovery Environment. Recovery access can vary by device and configuration.",
          "From Recovery, use the documented Startup Settings path to try Safe Mode. If Safe Mode provides a working desktop, review recent driver or software changes and use Device Manager or the hardware vendor's official package to roll back or reinstall the relevant display driver. Do not install a driver intended for a different laptop or graphics model.",
          "Some recovery actions can require the BitLocker recovery key. Locate the key before starting a recovery path that asks for it; do not clear the TPM or change firmware security settings in an attempt to bypass encryption. If the drive is encrypted and the key is unavailable, pause before making changes that could make data inaccessible."
        ]
      },
      {
        heading: "When to stop and avoid resetting Windows",
        paragraphs: [
          "Do not choose Reset this PC or a clean install merely because the desktop is black. First distinguish a display-output problem, a shell that fails to start, a driver regression and a wider startup failure. A reset can remove applications and settings, and any recovery operation has to be considered in light of data backups and encryption.",
          "If there is no display before Windows starts, the motherboard reports a hardware debug code, the computer repeatedly powers off, or a known-good external monitor also receives no signal, move to hardware diagnosis. If the machine is managed by an employer or school, check with its administrator before changing drivers, recovery options or security settings."
        ],
        relatedLinks: [
          { label: "PC turns on but has no display", href: "/pc-turns-on-but-no-display", description: "Follow this path when there is no image before Windows sign-in or the PC may not complete POST." },
          { label: "Complete Windows troubleshooting guide", href: "/windows-troubleshooting-complete-guide", description: "Use the broader Windows recovery workflow when the symptom spans several startup stages." }
        ]
      }
    ],
    sources: [
      { label: "Microsoft Support: Troubleshooting blank screens in Windows", url: "https://support.microsoft.com/en-us/windows/hardware/display-graphics/troubleshooting-blank-screens-in-windows" },
      { label: "Microsoft Support: Update drivers through Device Manager", url: "https://support.microsoft.com/en-us/windows/update-drivers-through-device-manager-in-windows-ec62f46c-ff14-c91d-eead-d7126dc1f7b6" },
      { label: "Microsoft Support: We can't sign in to your account", url: "https://support.microsoft.com/en-us/windows/security/identity-signin/we-can-t-sign-in-to-your-account-error-message" }
    ],
    faq: [
      { question: "Why is my Windows 11 screen black after I sign in?", answer: "Possible causes include display projection, a stalled Windows shell, a graphics-driver issue, a startup program or a user-profile problem. Check which shortcuts and tools still respond before choosing a repair." },
      { question: "Does restarting Explorer.exe always fix a black desktop?", answer: "No. It helps only when the Windows shell is the relevant failure. If Explorer does not start or the screen goes black again, investigate display drivers, startup software and recovery options." },
      { question: "Can I reset Windows if I cannot see the desktop?", answer: "A reset is not the first step. Try the display, shell and recovery checks first, protect important files, and make sure you have the BitLocker recovery key if encryption is enabled." }
    ],
    howTo: {
      name: "Troubleshoot a black screen after Windows sign-in",
      steps: [
        "Confirm the screen is black after sign-in rather than before the PC displays the Windows logo.",
        "Try the graphics reset shortcut, display projection options and Ctrl + Alt + Delete.",
        "If Task Manager opens, run explorer.exe once to test the Windows shell.",
        "If needed, enter Windows Recovery Environment and try Safe Mode.",
        "Use the official driver or recovery path that matches the evidence, protecting encrypted data before recovery actions."
      ]
    }
  },
  {
    id: "laptop-plugged-in-not-charging",
    slug: "laptop-plugged-in-not-charging",
    title: "USB-C Laptop Charging Slowly or Losing Charge on AC Power?",
    seoTitle: "USB-C Laptop Charging Slowly? Fix AC Battery Drain",
    dek: "Find out why a USB-C laptop charges slowly or loses battery while plugged in. Check USB Power Delivery wattage, cable ratings, docks, Windows diagnostics and charging-port faults.",
    metaDescription: "USB-C laptop charging slowly or losing battery on AC? Check USB-PD wattage, 60W cable limits, docks, GaN power sharing, Windows diagnostics and port faults.",
    excerpt: "A laptop can show that it is plugged in while receiving less power than the system is using. Isolate the charger, cable, USB-C port, dock and workload before replacing the battery.",
    category: "Hardware",
    subcategory: "Laptop power and battery",
    authorId: "imranNatiq",
    publishedAt: "2026-10-21",
    updatedAt: "2026-12-23",
    readingTime: 12,
    tags: ["USB-C Laptop Charging", "USB Power Delivery", "USB-PD 3.1 EPR", "60W USB-C Cable", "5A E-Marker Cable", "100W USB-C Charger", "Laptop Battery Draining on AC", "Windows 11 Slow Charger", "USB-C Dock", "GaN Charger", "Laptop Battery Health"],
    appliesTo: ["Windows 11; some checks also apply to Windows 10", "USB-C charging capability and power limits depend on the exact laptop model"],
    relatedArticles: ["laptop-wont-turn-on", "nvme-laptop-upgrade"],
    contentRole: "cluster",
    pillarPath: "/hardware",
    searchIntent: "informational",
    testing: "This is a source-led diagnostic workflow, not a claim that every laptop exposes the same firmware menu or sensor. BIOS adapter reporting, HWiNFO battery-rate fields, UCSI device names and reset procedures vary by model, embedded controller and Windows build. No universal dock power-loss figure or model-independent charging threshold is assumed. Confirm the exact laptop, charger, cable and dock specifications before buying parts.",
    content: [
      {
        heading: "Start here: separate a charge limit from a power shortage",
        paragraphs: [
          "When a USB-C laptop charges slowly or loses battery while plugged in, the battery is not automatically the failed part. The laptop may be receiving less power than the CPU, GPU, display and peripherals are using. Common causes include a cable limited to 3A, a charger that has reallocated power to another port, a dock whose host output is lower than its input rating, an unsupported USB-C charging port, or a USB Power Delivery negotiation that never reaches the laptop's required profile.",
          "A laptop may also pause charging at a configured percentage or briefly draw from the battery during a heavy workload. Those behaviors are different from a failed battery or port. Start with the pattern below, then measure the power path before ordering a charger or replacement battery."
        ],
        table: {
          caption: "USB-C charging symptoms: likely bottleneck and first verification",
          headers: ["Symptom", "Likely explanation", "First verification"],
          rows: [
            ["Windows displays a Slow charger or weak-charger warning", "The negotiated source, cable or port is not providing the power level the laptop expects.", "Connect the approved charger directly to a charging-capable port with a correctly rated cable; remove the dock."],
            ["Battery percentage rises very slowly while the laptop is idle", "The charger, cable or port may be supplying less power than the laptop's normal charging requirement.", "Check the exact model's adapter specification and the wattage or adapter status reported in BIOS/UEFI, when available."],
            ["Battery drains during gaming, rendering or compiling while connected", "Peak system demand may exceed the USB-C input; the laptop may supplement power from its battery.", "Repeat the workload with the approved full-wattage adapter and compare battery-rate readings."],
            ["Charging works directly but slows through a dock or monitor", "The dock's USB-C host output may be lower than its power-input rating after the dock and peripherals use part of the budget.", "Check the dock's stated host charging output, not just the wattage printed beside its power input."],
            ["Charging slows when a phone is connected to a second GaN charger port", "The adapter may redistribute its total output across ports and renegotiate the laptop's allocation.", "Disconnect every other device from the brick and repeat the same test."],
            ["Charging stops at 60%, 80% or another repeatable level", "A battery-care threshold or thermal protection feature may be active.", "Review the model's battery-care utility and BIOS settings before treating the symptom as a fault."],
            ["Charging cuts in and out when the plug moves", "A worn cable, loose receptacle or damaged port solder joint may interrupt the connection.", "Stop flexing the connector. Cross-test only if the port is physically stable; arrange inspection if it is loose or damaged."],
            ["An inline meter shows 5V or 9V", "The connection may be at an initial or lower power state, or the meter may not show the negotiated mode correctly.", "Check the meter's USB-PD capability and observe a stable connection under load; one voltage reading is not a diagnosis."]
          ]
        },
        relatedLinks: [
          { label: "Windows troubleshooting: complete diagnostic guide", href: "/windows-troubleshooting-complete-guide", description: "Use the wider symptom-first process when the cause may involve Windows, firmware or hardware." },
          { label: "Laptop battery health and warning signs", href: "/laptop-battery-warning-signs", description: "Recognize battery wear, abnormal heat and swelling before continuing." }
        ]
      },
      {
        heading: "Understand USB-PD wattage, PDOs and cable limits",
        paragraphs: [
          "USB Power Delivery (USB-PD) is a negotiated power system. The charger advertises supported power profiles, called Power Data Objects (PDOs), and the laptop requests a compatible profile. The cable, connector, charger, dock and laptop must all support the requested voltage and current. A 100W label on the wall charger does not guarantee that 100W reaches the laptop.",
          "The multiplication is simple: watts equal volts multiplied by amps. At 20V, a 3A cable path is limited to 60W; a 5A path can reach 100W when the charger and laptop support that profile. USB-PD 3.1 Extended Power Range (EPR) adds higher fixed voltages, including 28V for 140W and 48V for 240W. EPR operation requires compatible source, sink and cable hardware; a laptop that supports only standard-power-range USB-PD cannot use an EPR rating simply because the charger has it.",
          "For detachable USB-C-to-USB-C cables, currents above 3A require an electronically marked cable (E-Marker) so the source can identify the cable's current capability. A 3A cable at 20V cannot deliver 100W. When buying a replacement, check the cable's stated wattage and certification marks rather than relying on connector shape, thickness or a product title."
        ],
        table: {
          caption: "Common USB-PD power examples (the laptop must support the same profile)",
          headers: ["Voltage and current", "Maximum power", "What it represents"],
          rows: [
            ["20V × 3A", "60W", "Common 3A USB-C cable ceiling at 20V."],
            ["20V × 5A", "100W", "USB-PD standard-power-range maximum; requires a cable rated for 5A."],
            ["28V × 5A", "140W", "USB-PD 3.1 EPR fixed-voltage level."],
            ["36V × 5A", "180W", "Higher USB-PD 3.1 EPR power level."],
            ["48V × 5A", "240W", "USB-PD 3.1 EPR maximum power level."]
          ]
        },
        image: {
          src: "/images/usb-c-pd-wattage-guide.svg",
          alt: "USB Power Delivery diagram comparing a 3A cable limited to 60 watts at 20 volts, a 5A E-Marker cable capable of 100 watts, and USB-PD 3.1 EPR power levels.",
          caption: "Illustrative USB-PD power paths. The negotiated result is always limited by the lowest-rated compatible part in the complete charger-to-laptop chain."
        }
      },
      {
        heading: "Measure the charging behavior before replacing parts",
        paragraphs: [
          "Use a repeatable comparison instead of judging charging by the battery icon alone. Record the exact laptop model, charger model and wattage, cable rating, USB-C port used, dock or monitor model, battery percentage, Windows power mode and workload. Change one item at a time so the result can be interpreted.",
          "Check BIOS or UEFI first if the manufacturer exposes an AC adapter or USB-C power status field. On supported Dell, HP and Lenovo systems, firmware diagnostics may show a recognized adapter wattage, adapter type or an Unknown status. The menu and available fields differ by model. If a 100W-capable setup is reported as Unknown or at a lower rating, bypass the dock and cross-check the approved adapter and cable before assuming Windows is responsible.",
          "In HWiNFO64, open Sensors and look under the Battery section for a Charge Rate or Discharge Rate reading if the laptop's embedded controller exposes one. Record the reading at idle and during the same repeatable workload. Some systems expose separate charge and discharge values, some use different sign conventions, and some expose no useful rate at all. This is a battery-side measurement, not a direct measurement of USB-C input wattage.",
          "A USB-C inline power meter can show voltage, current and sometimes the negotiated USB-PD profile. Use a meter rated for the voltage, current and EPR level in the test path. Calculate watts as volts multiplied by amps, and wait for the connection to stabilize. A 5V or 9V display alone does not prove a failed CC1/CC2 line or PD controller: the device may be at an initial state, may request less power at that moment, or the meter may not decode the full negotiation.",
          "Windows 11 can show a Slow charger notification when the connected source is not providing the power the system expects. Treat the message as a useful clue, not a complete fault code: the charger, cable, dock, host port or model-specific power policy can all contribute."
        ],
        steps: [
          "Record the laptop's exact model and its manufacturer-recommended adapter wattage and charging port.",
          "Connect the approved charger directly to the laptop, with no dock, monitor or hub in between.",
          "Use a cable rated for the charger and laptop's required current; confirm 5A E-Marker capability when the required profile exceeds 3A.",
          "Check BIOS/UEFI adapter status if the model reports it, then record the battery level and any Windows charging notification.",
          "Compare HWiNFO battery Charge Rate or Discharge Rate at idle and during one repeatable workload, where the sensor is available.",
          "Use a suitably rated USB-C meter only when you need to inspect the negotiated voltage and current; do not treat one transient reading as proof of a fault.",
          "Run powercfg /batteryreport to inspect capacity and usage history, remembering that it does not measure charger wattage or test the USB-C port."
        ],
        codeBlocks: ["powercfg /batteryreport"],
        relatedLinks: [
          { label: "Windows Battery Health Analyzer", href: "/tools/windows-battery-health-analyzer", description: "Open a saved battery report locally and compare its design and full-charge capacity figures." },
          { label: "Laptop battery health and warning signs", href: "/laptop-battery-warning-signs", description: "Interpret battery wear and identify safety symptoms that need service." }
        ]
      },
      {
        heading: "1. A 3A USB-C cable can cap a 100W charger at 60W",
        paragraphs: [
          "A charger can advertise 100W while a 3A USB-C cable limits the connection to 60W at 20V. The laptop then receives the lower supported profile even though the adapter label looks powerful enough. This is one reason a new charger sometimes makes no difference: the original cable is still the limiting part.",
          "Use a USB-C-to-USB-C cable whose documented power rating meets or exceeds the laptop's requirement. For a 100W standard-range connection, the cable must support 5A and contain the required E-Marker. For 140W or higher, verify that the cable, charger and laptop all support the necessary USB-PD 3.1 EPR capabilities. USB-IF cable logos and certification information are more reliable than an unverified marketplace title.",
          "Do not confuse data speed with charging capability. A cable advertised as USB 3.2, USB4 or 40Gbps is not automatically rated for the required power. Check both the data rating and the power rating."
        ]
      },
      {
        heading: "2. A dock or monitor may deliver less power to the laptop than it receives",
        paragraphs: [
          "A dock's power-input rating and its laptop-charging output are different specifications. Part of the incoming budget may operate the dock itself and attached functions such as displays, Ethernet, storage and USB devices. A dock supplied by a 100W adapter might therefore advertise a lower maximum host-charging output. The exact difference depends on the dock design and manufacturer specification; there is no universal 15W or 20W deduction.",
          "Read the dock's host-output specification, not only the wattage of its included power brick or the phrase Power Delivery passthrough. Check whether its maximum output changes when multiple displays or bus-powered devices are attached. USB-C monitors also vary: two monitors with the same connector can provide different laptop-charging wattages.",
          "Disconnect the dock and connect the same approved charger and cable directly to the laptop. If charging improves, reconnect the dock with peripherals removed, then add one device at a time. This separates a dock power-budget issue from an adapter or laptop-port fault."
        ],
        bullets: [
          "Compare the dock's power-input rating with its stated host-charging output.",
          "Check the monitor or dock manual for the maximum USB-C power delivered to the host.",
          "Repeat the test with the dock bypassed and the same charger/cable.",
          "Do not infer a 100W laptop output from a 100W dock power input."
        ]
      },
      {
        heading: "3. A multi-port GaN charger can redistribute power",
        paragraphs: [
          "Multi-port GaN chargers share a fixed total power budget. When a phone, tablet or second laptop is connected, the charger may move from a single-port allocation to a split such as 65W plus 30W. Those figures are examples only: the actual allocation depends on the exact charger model, ports used and its power-sharing table.",
          "Adding or removing another device can cause the charger to interrupt and renegotiate its USB-PD output. The laptop may briefly stop charging, then resume at a lower rate. If the battery starts draining only after a second device is connected to the charger, unplug every secondary device and repeat the same workload.",
          "Check the charger's printed port table or official manual. A 100W total charger is not necessarily able to provide 100W from every port simultaneously, and the first port may not retain its maximum allocation when other ports are active."
        ]
      },
      {
        heading: "4. Heavy workloads or OEM power requirements can exceed USB-C input",
        paragraphs: [
          "A laptop may charge normally while browsing but lose battery during gaming, rendering, compiling or other sustained work. The processor, graphics processor, display and peripherals can draw more power than the connected USB-C source provides. Some systems use Hybrid Power or a battery-boost design in which the adapter supplies most of the load while the battery covers short or sustained peaks.",
          "USB-PD standard power range tops out at 100W. USB-PD 3.1 EPR can provide higher standard profiles, including 140W, 180W and 240W, but both the laptop and charger must explicitly support the required level. Some performance laptops also rely on a manufacturer-specific adapter-identification or high-wattage charging method. A generic 100W PD charger may be safe and useful for light work while still being insufficient for the laptop's full performance profile.",
          "Check the exact model's manual for required adapter wattage and whether USB-C is a full-power input or a secondary charging option. Do not assume that every USB-C or Thunderbolt port accepts charging input, or that every gaming laptop can run at maximum CPU/GPU power from a 100W PD adapter. Use the bundled barrel or OEM USB-C adapter when the manufacturer specifies it for full load.",
          "Heat can add another limit. Battery temperature, system temperature and firmware policy may reduce charging current or pause charging to protect the pack. Compare the same workload after the laptop cools and make sure air intakes are clear. If performance drops or fans run abnormally, use the existing [GPU overheating diagnostic guide](/gpu-overheating-gaming-pc-causes-fix) as a separate thermal investigation; a temperature reading alone does not prove the charging system is faulty."
        ],
        relatedLinks: [
          { label: "GPU overheating while gaming: what to check", href: "/gpu-overheating-gaming-pc-causes-fix", description: "Investigate sustained heat, airflow and thermal behavior when battery drain coincides with a hot gaming workload." },
          { label: "PC power supply problems: symptoms and diagnosis", href: "/pc-power-supply-problems-symptoms", description: "Use the separate power-delivery guide for desktop adapter and PSU symptoms." }
        ]
      },
      {
        heading: "5. USB-PD, the Embedded Controller or UCSI firmware may be stuck",
        paragraphs: [
          "USB-C power negotiation involves more than the connector's physical fit. The charger and laptop communicate over the Configuration Channel (CC) connection, identify cable capability where required, and agree on a supported power profile. Firmware and the laptop's Embedded Controller (EC) participate in power policy on many systems. If the controller or its Windows interface stops reporting connector status correctly, the port can behave intermittently or Windows can show a charging notification.",
          "On supported Windows systems, the USB Connector Manager and UCSI stack provide the operating-system interface to USB Type-C connector and power information. In Device Manager, look for a UCM-UCSI ACPI Device or USB Connector Manager entry; its exact category and display name vary by manufacturer and Windows version. A warning icon or Code 43 is a reason to record the device status and check the laptop maker's chipset, USB-C and BIOS/EC updates. It is not, on its own, proof that the motherboard is damaged.",
          "A model-specific Embedded Controller reset or power reset may clear a temporary controller state. The sequence is not universal: some laptops require a particular shutdown and power-disconnection sequence, some have a reset pinhole, and some require a documented key or BIOS procedure. Follow the manufacturer's instructions for the exact model. Do not apply a generic 30- or 60-second button hold if the manual specifies another method, and do not update BIOS while power is unstable.",
          "After a reset, retest the approved adapter directly. If the device still reports an unknown adapter, fails to negotiate the expected profile or repeatedly disconnects, continue with physical inspection rather than repeatedly reinstalling drivers."
        ],
        relatedLinks: [
          { label: "Windows says connected but has no internet", href: "/windows-11-wifi-connected-no-internet", description: "Use this only when the broader issue also involves a Windows networking symptom; it is not a USB-C charging repair." },
          { label: "Windows USB device troubleshooting", href: "/windows-11-usb-device-not-recognized", description: "Check the separate USB device path when the port also fails to enumerate data devices." }
        ]
      },
      {
        heading: "6. A USB-C receptacle, CC path or motherboard power controller may be damaged",
        paragraphs: [
          "Physical warning signs include a connector that rocks in the socket, charging that changes when the cable is touched, a visibly damaged or displaced internal tongue, darkened or corroded contacts, heat discoloration, a burnt smell, or repeated disconnects with several known-good compatible chargers. Stop using a port that is loose, hot, scorched or mechanically damaged. Do not scrape contacts, insert metal tools or force the plug into a damaged receptacle.",
          "A technician may need to inspect the USB-C receptacle, its solder joints, the CC1/CC2 communication path, protection components, charging circuitry and the USB-PD controller IC. The fault can be on the port board or the motherboard, depending on the laptop design. Replacing the battery or buying another charger will not repair a damaged connector or board-level power path.",
          "A USB-C power meter can help narrow the fault, but it cannot certify port health. If an approved charger and correctly rated cable fail on every charging-capable port, or the connection drops when the port is moved, stop repeated testing and arrange a model-specific hardware inspection."
        ]
      },
      {
        heading: "Recognize charge thresholds and battery-protection behavior",
        paragraphs: [
          "A battery that repeatedly stops at 60%, 80% or 85% may be following an OEM charge limit rather than failing. Lenovo Vantage can expose Conservation Mode or battery charge thresholds; MyASUS includes Battery Care or Battery Health Charging modes on supported systems; and Dell Power Manager or BIOS battery settings may provide charge modes on supported models. The exact names, percentages and availability vary by laptop.",
          "HP uses more than one battery-protection feature. HP Battery Health Manager can offer charge-management modes on supported business systems, while Adaptive Battery Optimizer monitors battery temperature, charging status and usage patterns and can activate protective measures. Do not describe Adaptive Battery Optimizer as a universal fixed 80% charge cap; check the exact HP model's BIOS and diagnostics.",
          "If the laptop stops at a repeatable percentage, inspect the OEM utility and firmware setting before changing it. Some systems intentionally wait until the battery falls below a small hysteresis band before charging again. Also remember that high battery temperature can trigger protective charging behavior. A single unchanged percentage is not enough evidence to replace the battery."
        ],
        relatedLinks: [
          { label: "Laptop battery health and warning signs", href: "/laptop-battery-warning-signs", description: "Separate normal charge limits from wear, swelling and other battery-health concerns." }
        ]
      },
      {
        heading: "Use a safe diagnostic order and know when to stop",
        paragraphs: [
          "The most useful test changes one variable at a time. Start with the laptop's official adapter requirement, test directly without the dock, verify the cable rating and check the firmware's adapter status where available. Then compare idle and loaded battery-rate readings. Only after the external power path is known-good should you investigate Windows UCSI status, an EC reset or a possible hardware fault.",
          "Stop immediately if the battery is swollen, leaking, unusually hot, physically damaged or producing an unusual chemical or burnt smell. Do not press the case closed, puncture the battery or continue charging to gather more readings. Arrange qualified service and follow the manufacturer's battery-safety instructions."
        ],
        steps: [
          "Identify the exact laptop model and its supported charging ports and adapter wattage.",
          "Check whether the symptom is a fixed charge cap, slow charging at idle, drain under load, or intermittent connection.",
          "Bypass the dock and connect the approved adapter directly to the laptop.",
          "Verify that the cable supports the required USB-PD current and E-Marker capability.",
          "Check BIOS/UEFI adapter recognition and Windows charging notifications where supported.",
          "Compare battery Charge Rate or Discharge Rate at idle and under one repeatable workload if the laptop exposes that data.",
          "Review OEM battery-care settings and follow the exact model's EC/UCSI troubleshooting procedure if needed.",
          "Arrange hardware inspection for a loose, scorched, corroded or intermittent charging port, or any battery safety warning."
        ],
        relatedLinks: [
          { label: "Windows troubleshooting: complete diagnostic guide", href: "/windows-troubleshooting-complete-guide", description: "Follow the wider decision process when the symptoms cross software, firmware and hardware boundaries." },
          { label: "Windows Battery Health Analyzer", href: "/tools/windows-battery-health-analyzer", description: "Review the report's capacity and usage data without treating it as a USB-C power meter." }
        ]
      }
    ],
    sources: [
      { label: "Microsoft Support: PC is charging slowly or discharging while it is plugged in", url: "https://support.microsoft.com/en-us/windows/experience/power-battery/pc-is-charging-slowly-or-discharging-while-it-is-plugged-in" },
      { label: "Microsoft Support: Fix USB-C problems in Windows", url: "https://support.microsoft.com/en-us/windows/hardware/usb/fix-usb-c-problems-in-windows" },
      { label: "Microsoft Learn: Windows USB Type-C troubleshooting notifications", url: "https://learn.microsoft.com/en-us/windows-hardware/drivers/usbcon/usb-type-c-troubleshooting-notifications" },
      { label: "USB-IF: USB Charger and USB Power Delivery (including USB-PD 3.1 EPR)", url: "https://usb.org/usb-charger-pd" },
      { label: "USB-IF: USB Type-C cables and connectors", url: "https://www.usb.org/cable_connector" },
      { label: "Microsoft Learn: USB-C Connector System Software Interface (UCSI) driver", url: "https://learn.microsoft.com/en-us/windows-hardware/drivers/usbcon/ucsi" },
      { label: "Microsoft Learn: Powercfg command-line options and battery reports", url: "https://learn.microsoft.com/en-us/windows-hardware/design/device-experiences/powercfg-command-line-options" },
      { label: "Dell Support: Identify AC adapter damage and check adapter status", url: "https://www.dell.com/support/kbdoc/en-au/000125337/identify-ac-adapter-damage-on-dell-systems" },
      { label: "Lenovo Support: Battery not charging or stopping at 60%", url: "https://support.lenovo.com/us/en/solutions/HT103159" },
      { label: "ASUS Support: Battery Health Charging and MyASUS charge limits", url: "https://www.asus.com/support/faq/1032726/" },
      { label: "HP Support: Adaptive Battery Optimizer", url: "https://support.hp.com/emea_middle_east-en/document/ish_9908083-9908127-16" }
    ],
    faq: [
      { question: "Why does my laptop stop charging at 60%, 80% or 85%?", answer: "A manufacturer battery-care setting may be limiting the maximum charge to reduce battery aging. Check Lenovo Vantage, MyASUS, Dell Power Manager or BIOS battery settings where supported. On HP systems, distinguish Battery Health Manager from Adaptive Battery Optimizer, which uses battery conditions and usage patterns rather than acting as one universal fixed percentage cap." },
      { question: "Can a 65W USB-C charger damage a laptop that came with a 100W or 130W charger?", answer: "A standards-compliant USB-PD charger and compatible cable negotiate a supported power level; a lower-wattage charger does not normally force extra power into the laptop. It may charge slowly, trigger a warning, limit performance or allow the battery to drain under heavy load. Use the exact model's approved adapter for full performance." },
      { question: "Why does my 100W USB-C charger still trigger the Windows Slow charger warning?", answer: "The cable may be limited to 3A, another device may have reduced a multi-port charger's allocation, a dock may deliver less power to the host, or the laptop may require a model-specific higher-wattage adapter. Test the charger directly with a suitable 5A cable and confirm the laptop's input specification." },
      { question: "Why does my laptop lose battery while gaming even when plugged in through USB-C?", answer: "The combined CPU, GPU, display and peripheral load can exceed the negotiated USB-C input. Some laptops supplement the adapter with battery power during demanding work. Use the manufacturer-specified full-power adapter and verify whether the model supports the required USB-PD 3.1 EPR level or a proprietary adapter mode." },
      { question: "Can I charge through any USB-C port on my laptop?", answer: "No. Some USB-C ports support data only or provide power outward but do not accept charging input. Check the exact model's manual for a port marked for power input or USB-PD charging. Thunderbolt or USB4 branding alone does not guarantee that a port accepts laptop charging." },
      { question: "How can I tell whether the USB-C charging port is broken instead of the charger?", answer: "First test a known-good compatible adapter and correctly rated cable directly, without a dock. If the port is loose, visibly damaged, overheats, disconnects when touched or fails with several known-good chargers, stop stressing it and arrange a hardware inspection. A battery report or one USB-C meter reading cannot prove the port is healthy." }
    ],
    howTo: {
      name: "Diagnose a USB-C laptop that charges slowly or drains on AC power",
      steps: [
        "Confirm the exact laptop model, its charging-capable USB-C port and required adapter wattage.",
        "Separate an intentional OEM charge threshold from slow charging or battery drain under load.",
        "Bypass docks and hubs, then test the approved charger directly.",
        "Verify the cable's wattage and current rating, including a 5A E-Marker requirement when applicable.",
        "Check BIOS/UEFI adapter status, Windows charging notifications and available battery-rate sensors.",
        "Generate a Windows battery report to review capacity and usage history, not adapter input wattage.",
        "Use the model-specific OEM EC/UCSI reset procedure only when the external power path is known-good.",
        "Stop testing and seek qualified service if the port is damaged or the battery shows a safety warning."
      ]
    }
  },
  {
    id: "pc-turns-on-but-no-display",
    slug: "pc-turns-on-but-no-display",
    title: "PC Turns On but Has No Display: A Safe Diagnostic Guide",
    seoTitle: "PC Turns On but Has No Display? Fix",
    dek: "Find out whether a desktop's black screen comes from the monitor path, failed POST, memory, graphics or power connections before replacing parts.",
    metaDescription: "PC powers on but has no display? Check monitor input, graphics output, motherboard indicators and safe POST tests in order.",
    excerpt: "Fans and lights do not prove that a PC has completed POST. Separate a monitor or cable problem from a system that is not initializing its hardware before changing components.",
    category: "Hardware",
    subcategory: "Desktop troubleshooting",
    authorId: "imranNatiq",
    publishedAt: "2026-10-21",
    updatedAt: "2026-10-21",
    readingTime: 11,
    tags: ["Desktop PC", "No Display", "No POST", "GPU", "RAM", "Motherboard", "Power Supply", "Troubleshooting"],
    appliesTo: ["Desktop PCs; motherboard and OEM procedures vary by model"],
    relatedArticles: ["psu-failure-symptoms", "gpu-overheating"],
    contentRole: "cluster",
    pillarPath: "/hardware",
    searchIntent: "informational",
    testing: "Desktop diagnostic LEDs, beep codes, memory-slot recommendations and CMOS procedures are motherboard-specific. Consult the manual for the exact board or OEM system. Only perform internal checks if comfortable working with hardware and after disconnecting mains power.",
    content: [
      {
        heading: "Separate no signal, no image and failed POST",
        paragraphs: [
          "A desktop that lights up but shows no display can have a simple monitor-input problem, a faulty cable, a graphics-output mismatch or a system that never completes Power-On Self-Test (POST). Fans and RGB lighting can run even when the CPU, memory, GPU or motherboard has not initialized successfully.",
          "Before opening the case, record what the screen says and whether the system ever shows a manufacturer logo or BIOS/UEFI screen. Note recent changes such as a new GPU, RAM kit, CPU, display or BIOS update. Stop immediately if there is a burning smell, liquid damage or visible electrical damage."
        ],
        table: {
          caption: "Classify the no-display symptom before changing hardware",
          headers: ["What you observe", "Possible failure area", "First action"],
          rows: [
            ["Monitor says No signal", "Input, cable, GPU output or no video initialization", "Select the correct monitor input and test a known-good cable."],
            ["Backlight is on but image is black", "Display path or system startup stage", "Try another display and check whether a logo ever appears."],
            ["Motherboard CPU, DRAM, VGA or BOOT light stays on", "Component or startup stage indicated by the board", "Photograph the indicator and consult the exact motherboard manual."],
            ["Problem began after a hardware change", "Compatibility, seating or power connection", "Power down and reverse only the recent change if safe and documented."],
            ["Windows sign-in previously appeared, then screen goes black", "Windows display driver or desktop session", "Use the post-login black-screen guide rather than a pre-boot hardware workflow."]
          ]
        }
      },
      {
        heading: "Check the monitor, input and video cable",
        paragraphs: [
          "Confirm that the monitor has power and is set to the input connected to the PC. Test with a known-good cable and, if possible, a second monitor or a different supported output port. Remove docks, adapters and switches from the path while testing so the display chain has fewer variables.",
          "If the desktop has a separate graphics card, normally connect the display to the graphics card's outputs rather than the motherboard video ports. The motherboard ports work only when the installed CPU and system support integrated graphics and the firmware permits the output. Some processor models have no integrated graphics, so check the exact processor specification before trying this branch.",
          "A monitor working on another device proves only that it can display that test signal; it does not prove every cable, port or resolution combination is working. Keep the original symptom and change one item at a time."
        ],
        steps: [
          "Verify the display is powered on and the correct input is selected.",
          "Try a known-good cable and supported port.",
          "Test a second display if available.",
          "Use the graphics card's output unless the exact CPU supports integrated graphics.",
          "Observe whether a BIOS or manufacturer logo appears."
        ]
      },
      {
        heading: "Use motherboard indicators as evidence",
        paragraphs: [
          "Many motherboards have diagnostic LEDs, a small two-digit code display or a beep-code system. Common labels include CPU, DRAM, VGA and BOOT, but the meaning and expected behavior are defined by the board manual. A light that stays on can narrow the stage where initialization stopped; it is not a universal proof that a particular part is defective.",
          "Photograph the indicator after giving the system time to start and check the manual for that exact board revision. If there is a beep pattern, record the pattern and consult the manufacturer's interpretation. Do not swap parts based only on a generic internet chart that may describe a different model.",
          "For a new build or a PC that failed immediately after an upgrade, verify processor and RAM compatibility, the recommended DIMM slot, GPU seating and required CPU/PCIe power connectors against the board and component manuals."
        ]
      },
      {
        heading: "Try minimal-hardware checks only if you are comfortable",
        paragraphs: [
          "Shut the PC down, switch off the power supply if it has an accessible switch, and disconnect the mains power before touching internal components. Follow the exact PC or motherboard service instructions and use sensible electrostatic-discharge precautions. Do not open a power supply; hazardous voltage can remain inside even after it is unplugged.",
          "If the manual supports it, disconnect nonessential peripherals and start with the minimum hardware needed for diagnosis. Memory testing may involve one module in a manufacturer-recommended slot, but do not guess the slot. Reseat a GPU or memory module only when you know how the retention mechanism works and the system is fully disconnected from power.",
          "Treat clearing CMOS as a model-specific later step. It can discard customized firmware settings and may change boot, memory or security configuration. Record needed settings first and follow the motherboard manual exactly. Never start a BIOS update when the system cannot maintain stable power or the recovery procedure is unclear."
        ],
        relatedLinks: [
          { label: "PC power supply symptoms", href: "/pc-power-supply-problems-symptoms", description: "Review power-failure symptoms without opening the power supply." },
          { label: "Windows 11 will not start", href: "/windows-11-wont-start-troubleshooting", description: "Continue here when the system displays an image but Windows cannot boot." },
          { label: "Black screen after Windows login", href: "/windows-11-black-screen-after-login", description: "Use this distinct workflow if the display fails after sign-in." }
        ]
      },
      {
        heading: "When professional diagnosis is safer",
        paragraphs: [
          "Seek qualified service if the PC has signs of electrical damage, a damaged connector, repeated power cycling, a burning smell, liquid exposure or a diagnostic code you cannot interpret. Stop if a component requires force or you are unsure how to disconnect it safely.",
          "If the PC is under warranty, check the system manufacturer's support path before removing parts or changing firmware. Give the technician the exact symptom, the last successful startup stage, any debug code and the changes already tested. This is more useful than a list of parts replaced without evidence."
        ]
      }
    ],
    sources: [
      { label: "Intel Support: No-boot/no-display guidance for Intel boxed desktop processors", url: "https://www.intel.com/content/www/us/en/support/articles/000021605/processors.html" },
      { label: "ASUS ROG Support: Motherboard no power, no boot or no display troubleshooting", url: "https://rog.asus.com/support/faq/1042632/" },
      { label: "Microsoft Support: Troubleshooting blank screens in Windows", url: "https://support.microsoft.com/en-us/windows/hardware/display-graphics/troubleshooting-blank-screens-in-windows" }
    ],
    faq: [
      { question: "Can a PC turn on even if it has not passed POST?", answer: "Yes. Fans, lighting and some motherboard LEDs can operate before the system successfully initializes hardware. Look for the board's diagnostic indicator and whether a BIOS or manufacturer logo appears." },
      { question: "Should I connect my monitor to the motherboard instead of the graphics card?", answer: "Only if the exact CPU supports integrated graphics and the system supports that output. Many CPU models do not provide integrated graphics, so check the processor specification first." },
      { question: "Should I clear CMOS when there is no display?", answer: "Not as the first step. Check the monitor path, power connections, recent changes and model-specific debug indicators first. Clearing CMOS can erase customized firmware settings and must follow the board manual." }
    ],
    howTo: {
      name: "Diagnose a desktop PC that powers on without displaying an image",
      steps: [
        "Record whether the monitor reports No signal and whether a BIOS or manufacturer logo appears.",
        "Check monitor power, input, cable and a second display if available.",
        "Connect to the appropriate graphics output after verifying integrated-graphics support.",
        "Record motherboard diagnostic LEDs or beep codes and consult the exact manual.",
        "Perform internal checks only with mains power disconnected and according to the system service documentation."
      ]
    }
  },
  {
    id: "ssd-not-detected-in-bios-or-windows",
    slug: "ssd-not-detected-in-bios-or-windows",
    title: "SSD Not Detected in BIOS or Windows: Find the Failure Point",
    seoTitle: "SSD Not Detected in BIOS or Windows? Fix",
    dek: "Find out whether an SSD is missing at firmware level, detected but not mounted by Windows, offline, missing a drive letter or possibly failing—without risking existing data.",
    metaDescription: "SSD not detected in BIOS or Windows? Check firmware, Disk Management and drive health safely before initializing or formatting anything.",
    excerpt: "Protect existing data before attempting repairs. A drive missing in BIOS is a different problem from a drive visible in Disk Management but absent from File Explorer, and initializing or formatting the wrong disk can destroy access to data.",
    category: "Hardware",
    subcategory: "Storage",
    authorId: "imranNatiq",
    publishedAt: "2026-10-21",
    updatedAt: "2026-10-21",
    readingTime: 11,
    tags: ["SSD", "NVMe", "SATA SSD", "Disk Management", "BIOS", "Storage", "Data Protection", "Troubleshooting"],
    appliesTo: ["Windows 11", "Windows 10; firmware and slot support vary by computer"],
    relatedArticles: ["ssd-health", "ssd-slowdown"],
    contentRole: "cluster",
    pillarPath: "/hardware",
    searchIntent: "informational",
    testing: "Disk Management labels do not by themselves prove a drive is healthy. Initialization, formatting, partition deletion and certain command-line operations can destroy access to existing files. If the drive contains needed data, prioritize preservation and manufacturer-approved diagnostics over attempts to make it appear in File Explorer.",
    content: [
      {
        heading: "Protect the data before troubleshooting",
        paragraphs: [
          "If the SSD previously contained files you need, do not initialize it, format it, delete partitions or run destructive disk commands just because Windows asks for action. A disk can be missing because of a connection, slot-compatibility or hardware fault, and a damaged partition can also prevent normal mounting. Changing its layout may make recovery more difficult.",
          "Start by deciding whether this is a brand-new empty drive or a drive that was already used. If the drive has important data and suddenly disappeared, repeatedly restarting, reseating or running repairs is not a substitute for a backup or recovery plan. If the drive intermittently vanishes, reports errors or fails a manufacturer's health test, stop unnecessary writes and consider qualified data recovery."
        ],
        table: {
          caption: "Where the SSD is visible determines the next safe step",
          headers: ["What you observe", "What it may mean", "Safe next step"],
          rows: [
            ["SSD is absent in BIOS/UEFI", "Physical connection, slot support, power, firmware or drive fault", "Check the exact system manual and model-specific slot support."],
            ["SSD appears in BIOS but not in File Explorer", "Disk may be offline, unpartitioned, missing a letter or unreadable", "Open Disk Management and inspect status without initializing or formatting."],
            ["Drive appears as Offline", "Windows is not exposing it as an available disk", "Check why it is offline; bring it online only when the disk identity and data context are clear."],
            ["Partition is healthy but no letter appears", "A mounted volume may lack a drive letter", "Assign a letter only if the partition is the expected volume and data is intact."],
            ["Previously working drive disappears intermittently", "Connection, controller, firmware or drive-health problem", "Protect data and use the manufacturer's diagnostic or service guidance."]
          ]
        }
      },
      {
        heading: "Check whether the drive is detected by BIOS or UEFI",
        paragraphs: [
          "Enter firmware setup using the method documented for the exact laptop or motherboard, then look for storage or NVMe/SATA device information. Menu names vary. If the drive is not listed, changing a Windows drive letter or reinstalling a Windows application will not fix that detection layer.",
          "For a desktop SATA SSD, the model manual may identify data-cable and power-connector checks. For an M.2 drive, verify that the slot supports the installed drive type and length, and check whether the manual describes shared lanes or ports that become unavailable with particular configurations. M.2 describes a physical form factor; it does not guarantee that every slot supports both SATA and NVMe.",
          "Only inspect internal connections when the system is fully powered down, unplugged and safe to open. Follow the manufacturer's service guide. If removing the drive could affect warranty or you are not comfortable handling small connectors, stop and use professional service."
        ]
      },
      {
        heading: "Inspect the disk in Windows Disk Management",
        paragraphs: [
          "If firmware detects the SSD, open Disk Management by right-clicking Start and choosing Disk Management, or search for Create and format hard disk partitions. Compare the capacity and status carefully so you do not select the Windows system disk or a different external drive.",
          "An Offline disk, a healthy partition without a drive letter and an Unallocated disk are different conditions. If an expected healthy partition simply lacks a letter, a letter may restore access without formatting. If a disk is offline, check the context and its identity before bringing it online. If the partition shows RAW, Unknown or Not Initialized and the drive previously held files, do not treat that state as permission to initialize or format it.",
          "Initialization is intended for a new disk with no existing data. Microsoft explicitly separates this from troubleshooting a disk that already holds files. If the drive is genuinely new, empty and correctly detected, use Microsoft's supported setup procedure; otherwise preserve the existing layout and investigate why Windows cannot read it."
        ],
        relatedLinks: [
          { label: "How to check SSD health in Windows", href: "/how-to-check-ssd-health-windows", description: "Review drive-health indicators and their limitations." },
          { label: "Laptop NVMe SSD upgrade compatibility", href: "/laptop-nvme-ssd-upgrade-compatibility", description: "Check form factor, interface and slot support for an upgrade." }
        ]
      },
      {
        heading: "Use manufacturer diagnostics without risking files",
        paragraphs: [
          "If Windows or firmware intermittently detects the drive, check the SSD manufacturer's official diagnostic utility and support documentation for the exact model. Save any available error code or health report. Do not assume a single SMART value or an application displaying Good proves the entire storage path is fault-free.",
          "Avoid firmware updates, secure erase, format, partition changes or command-line repairs until you have confirmed the data is backed up and the operation is appropriate for the problem. If the device is disconnecting during use or reporting media errors, prioritize data preservation over stress tests.",
          "For a drive that is not detected in firmware after confirming supported slot, proper installation and model-specific connections, the remaining possibilities may include the SSD itself, the slot, controller or motherboard. A cross-test can help only if performed with compatible hardware and with the data-preservation risks understood."
        ]
      },
      {
        heading: "Know when to stop",
        paragraphs: [
          "Stop when the drive contains irreplaceable data and is repeatedly disappearing, cannot be read, or makes a previously used data volume appear blank or uninitialized. Do not create a new volume to see whether the disk starts working. Record the exact firmware and Disk Management status and seek an experienced storage technician or data-recovery service when the files are important.",
          "Once data is safe, keep a backup and follow the SSD or computer manufacturer's replacement procedure if diagnostics identify a failing drive. If the SSD is detected in firmware but Windows cannot mount a volume, continue with the appropriate Windows storage path rather than immediately buying another drive."
        ],
        relatedLinks: [
          { label: "Why an SSD can slow down over time", href: "/why-ssd-is-slowing-down-windows", description: "Diagnose performance symptoms when the drive is still detected." },
          { label: "NVMe SSD temperatures", href: "/nvme-ssd-temperature-too-high", description: "Check temperature and thermal throttling when the drive remains accessible." }
        ]
      }
    ],
    sources: [
      { label: "Microsoft Learn: Overview of Disk Management", url: "https://learn.microsoft.com/en-us/windows-server/storage/disk-management/overview-of-disk-management" },
      { label: "Microsoft Learn: Initialize new disks", url: "https://learn.microsoft.com/en-us/windows-server/storage/disk-management/initialize-new-disks" },
      { label: "Microsoft Learn: Troubleshoot Disk Management", url: "https://learn.microsoft.com/en-us/troubleshoot/windows-server/backup-and-storage/troubleshoot-disk-management" }
    ],
    faq: [
      { question: "Why is my SSD detected in BIOS but not in File Explorer?", answer: "Windows may see the disk as offline, unallocated, missing a drive letter or unable to read its partition. Check Disk Management without initializing or formatting a drive that already contains data." },
      { question: "Should I initialize an SSD that says Not Initialized?", answer: "Only when you have confirmed it is a new, empty disk with no existing data. If it previously held files, initializing it can put data at risk; investigate the fault and preserve the drive first." },
      { question: "Can an M.2 SSD fit a slot but still not work?", answer: "Yes. Physical fit alone does not confirm that the slot supports the drive's interface or configuration. Check the exact system manual for NVMe/SATA support and shared-slot limitations." },
      { question: "What should I do if an SSD keeps disappearing?", answer: "Protect important files, avoid unnecessary writes and record the manufacturer's diagnostic results. Intermittent detection can involve the drive, connection, slot or controller and needs more than a drive-letter change." }
    ],
    howTo: {
      name: "Diagnose an SSD that is not detected",
      steps: [
        "Protect existing data and do not initialize, format or delete partitions on a previously used drive.",
        "Check whether BIOS or UEFI detects the drive.",
        "If firmware detects it, inspect the correct device in Disk Management and note its exact status.",
        "Use the computer and SSD manufacturer's official manuals and diagnostics for the model.",
        "If important data is at risk or detection remains intermittent, stop further writes and seek qualified service."
      ]
    }
  },
  {
    id: "usb-device-not-recognized",
    slug: "windows-11-usb-device-not-recognized",
    title: "USB Device Not Recognized in Windows: A Diagnostic Guide",
    seoTitle: "USB Device Not Recognized in Windows? Fix",
    dek: "Find out whether a USB problem follows the device, cable, port, hub, power path or Windows driver before reinstalling software or formatting a storage device.",
    metaDescription: "USB device not recognized in Windows 11? Test the device, cable, port and Device Manager safely before driver changes or formatting.",
    excerpt: "Start by cross-testing the device and cable on a direct port and another computer. Record the exact Device Manager error, and never format a USB storage device containing files you need just because Windows cannot read it.",
    category: "Windows",
    subcategory: "USB and device drivers",
    authorId: "imranNatiq",
    publishedAt: "2026-10-21",
    updatedAt: "2026-10-21",
    readingTime: 10,
    tags: ["Windows 11", "Windows 10", "USB", "Device Manager", "USB-C", "Drivers", "External Storage", "Troubleshooting"],
    appliesTo: ["Windows 11", "Windows 10; USB features depend on the device and port"],
    relatedArticles: ["windows-unknown-device", "windows-troubleshooting-universal"],
    contentRole: "cluster",
    pillarPath: "/windows-troubleshooting-complete-guide",
    searchIntent: "informational",
    testing: "A USB error can originate from the peripheral, cable, port, hub, power budget, device firmware or Windows driver stack. A cross-test isolates the fault more reliably than changing every driver at once. The available error details differ between device classes and Windows versions.",
    content: [
      {
        heading: "Check which part of the USB connection fails",
        paragraphs: [
          "The message USB device not recognized is a symptom, not a diagnosis. The peripheral may be faulty, the cable may carry power but not data, the port or hub may be damaged, the device may need more power, or Windows may have a driver or enumeration problem. A storage drive that does not appear in File Explorer follows a slightly different path from a mouse or keyboard that never connects.",
          "If the device is a USB storage drive with important files, do not accept a format or initialization prompt as a fix. Preserve the data first. If the connector or port is visibly damaged, hot, smells burnt or only works when held at an angle, stop testing it."
        ],
        table: {
          caption: "Use controlled cross-tests to isolate a USB failure",
          headers: ["Test result", "What it suggests", "Next step"],
          rows: [
            ["One device fails in one port", "Port, cable or device-specific issue", "Try a direct alternate port and a known-good compatible cable."],
            ["Several devices fail in the same port", "Port, hub, power or host-controller path", "Remove the hub and test another direct port."],
            ["Device works on another computer", "Original PC, port, driver or power path", "Inspect Device Manager and test a direct port."],
            ["Device fails on two computers with a known-good cable", "Peripheral, cable compatibility or device firmware", "Check the device manufacturer's support instructions."],
            ["Storage device appears in Disk Management but not File Explorer", "Mounting, partition or drive-letter issue rather than USB enumeration alone", "Follow the SSD/disk detection guide and protect data."]
          ]
        }
      },
      {
        heading: "Test the device, cable, port and hub one at a time",
        paragraphs: [
          "Disconnect the device, wait briefly and connect it directly to a built-in USB port rather than a dock or unpowered hub. On a desktop, test another accessible port that is documented for the same connector type. For a device with a detachable cable, try a known-good cable that supports the device's data and power needs; some cables are intended primarily for charging.",
          "If the peripheral needs substantial power, use its manufacturer-approved power supply or a suitable powered hub. A hub adds another component to the connection path, so remove it during initial isolation and add it back only after the direct test is stable.",
          "Test the same device on another computer if available. If it works there, focus on the original PC's port, host controller, driver stack or power path. If it fails across systems with a known-good cable, the peripheral or its firmware becomes a stronger suspect. Neither test is conclusive on its own, but together they narrow the possibilities."
        ],
        steps: [
          "Safely disconnect the peripheral and inspect the connector externally.",
          "Connect directly to a different suitable port without a hub.",
          "Test with a known-good, data-capable cable where the cable is detachable.",
          "Try the same device on another computer if available.",
          "Record exactly which combination succeeds or fails before changing drivers."
        ]
      },
      {
        heading: "Read the Device Manager error before reinstalling a driver",
        paragraphs: [
          "Open Device Manager, find the affected device or Unknown USB Device entry, and open Properties. Record the exact Device status error code and the device name before making changes. A yellow warning symbol shows that Windows has a problem with the device, but the code and device class give more useful direction.",
          "If the code points to a missing or malfunctioning driver, use Windows Update or the peripheral maker's official support page for the exact model and Windows version. Microsoft documents how to update, reinstall or roll back a specific driver through Device Manager. Avoid bulk driver updaters and registry cleaners.",
          "If the issue began immediately after a driver update, use the driver's Roll Back Driver option when available and compare behavior. If you uninstall a device entry as a targeted troubleshooting step, save your work first and restart Windows so it can re-enumerate the hardware. Do not repeatedly uninstall every USB controller without a model-specific reason."
        ],
        relatedLinks: [
          { label: "Unknown device in Device Manager", href: "/windows-11-unknown-device-device-manager", description: "Use hardware IDs and device status to identify a driver problem." },
          { label: "SSD not detected in BIOS or Windows", href: "/ssd-not-detected-in-bios-or-windows", description: "Follow the data-safe workflow when the USB device is storage." }
        ]
      },
      {
        heading: "Treat USB storage differently from a keyboard or mouse",
        paragraphs: [
          "If a USB flash drive or external SSD is detected by Windows but not shown in File Explorer, open Disk Management and inspect its status without making changes. It may be offline or lack a drive letter, but it may also have a damaged partition or failing storage. Use its capacity and identity to make sure you are looking at the correct device.",
          "Do not initialize, format, delete partitions or run destructive disk commands on a drive containing important files. If it reports RAW, Not Initialized, I/O errors or disappears intermittently, prioritize a backup or recovery path rather than trying to make the warning disappear.",
          "For USB-C devices, check the port and cable capability as well as the connector shape. A USB-C port may support a subset of data, display or power features, and a physically compatible cable does not automatically support every mode. Use the device and computer manuals for the exact capabilities."
        ],
        relatedLinks: [
          { label: "Complete Windows troubleshooting guide", href: "/windows-troubleshooting-complete-guide", description: "Start with the symptom-first workflow if the fault extends beyond USB." }
        ]
      },
      {
        heading: "When the fault needs hardware service",
        paragraphs: [
          "Stop using a port that is loose, visibly bent, burnt or unusually hot. Do not force an oversized connector into a port, bend the plug to maintain contact, or open a powered device to inspect its circuitry. A damaged port or peripheral may need service even if Windows no longer displays an error.",
          "If several devices fail on one PC after direct-port and cross-computer tests, update Windows through supported channels and check the computer manufacturer's official chipset or USB-controller guidance. If the machine is under warranty or the controller problem persists, seek model-specific service rather than installing unrelated drivers."
        ]
      }
    ],
    sources: [
      { label: "Microsoft Support: Fix USB-C problems in Windows", url: "https://support.microsoft.com/en-us/windows/hardware/usb/fix-usb-c-problems-in-windows" },
      { label: "Microsoft Support: Update drivers through Device Manager", url: "https://support.microsoft.com/en-us/windows/update-drivers-through-device-manager-in-windows-ec62f46c-ff14-c91d-eead-d7126dc1f7b6" },
      { label: "Microsoft Learn: Overview of Disk Management", url: "https://learn.microsoft.com/en-us/windows-server/storage/disk-management/overview-of-disk-management" }
    ],
    faq: [
      { question: "Why does Windows say USB device not recognized?", answer: "The message can arise from the device, cable, port, hub, power path or Windows driver stack. Test a direct port, a suitable known-good cable and another computer before choosing a repair." },
      { question: "Should I uninstall all USB controllers in Device Manager?", answer: "No. Start with the exact device and its error code, then follow the manufacturer's or Microsoft's targeted guidance. Broad controller changes can disrupt other peripherals and are not the first step." },
      { question: "What if my USB drive asks to be formatted?", answer: "Do not format it if you need the files. Check the drive's identity and status, avoid writes, and use a data-preservation or recovery path if the data matters." },
      { question: "Can a USB-C cable charge a device but fail to transfer data?", answer: "Yes. Cable capabilities vary. Use a known-good cable that supports the data function and power level required by the device, and verify the port capabilities in the manufacturer's documentation." }
    ],
    howTo: {
      name: "Troubleshoot a USB device that Windows does not recognize",
      steps: [
        "Record the exact symptom and protect data if the device is a storage drive.",
        "Test a direct port, compatible cable and another computer where possible.",
        "Record the device's error code in Device Manager.",
        "Use Windows Update or the device maker's official targeted driver for the exact model.",
        "Stop if the connector or port is physically damaged or a storage device shows signs of failure."
      ]
    }
  }
];
