
# Card Design

A simple card design created for learning or understanding the use of components and props uses Tailwind to style the UI.


## Tech Stack

**React.js** 

**Vite FrameWork**

**TailWind**


## Screenshot
<img width="1901" height="931" alt="Screenshot 2026-01-14 232851" src="https://github.com/user-attachments/assets/4386f018-c6ab-4a53-b842-6f2e58e43f75" />



## Copy Structure 
 
01 **Create your project**  

npm create vite@latest my-project
cd my-project

02 **Install Tailwind CSS**

npm install tailwindcss @tailwindcss/vite

03 **Configure the Vite plugin**

paste same code in your vite.config.ts file 

import { defineConfig } from 'vite'

import react from '@vitejs/plugin-react'

import tailwindcss from '@tailwindcss/vite'


export default defineConfig({

  plugins: [react(), tailwindcss()],
  
})


04 **Run**

npm run dev




## License

Specify the license under which you’re sharing the project.
E.g., MIT License — or whichever you prefer.
## Contact / Author

Rajat Pandey https://github.com/RajatPandey10 – creator/maintainer of this project
