# StaticServerIcons

A Vencord plugin that replaces animated server icons (WebP/GIF) with static versions.  
No more distracting spinning or bouncing icons: just clean, still images.

## How it works
Discord uses animated WebP icons with a filename prefix `a_` and an `animated=true` parameter.  
This plugin detects those icons and removes the prefix and the parameter, forcing Discord to serve the static version of the icon.  
(If a server only has an animated icon and no static fallback, the icon will simply remain unchanged.)

---
## Installation

**New to userplugins?** Start with the [official Vencord installation guide](https://docs.vencord.dev/installing/).

1. **Get the code:**
   Open a terminal inside your Vencord folder and clone this repository into the `src/userplugins` directory (create the `userplugins` folder first if it doesn't exist yet):
   ```
   cd Vencord/src/userplugins
   git clone https://github.com/Ferstak/vc-staticServerIcons
   ```

2. **Build the plugin:**  
   Still in the Vencord root folder, run:
   ```
   pnpm build
   ```
    - Depending on how you use Vencord (Discord Desktop, Vesktop, or in the browser), you may need extra steps to load your custom build.  
      - Check the [Installing your custom build](https://docs.vencord.dev/installing/#installing-your-custom-build) section for details.

3. **Apply changes:**  
    Completely restart your Discord client (quit and reopen, not just reload).

4. **Turn it on:**  
    Go to **Vencord Settings → Plugins** and enable **StaticServerIcons**.  
    After enabling, restart Discord once more.

The plugin should now be working.

---
### Credits
Plugin created by Ferstak.  
*Inspired by the need for a calmer Discord experience.*

