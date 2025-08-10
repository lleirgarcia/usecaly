# Caly — VoiceJournal for Life Progress Tracking

A modern, AI-powered voice journaling app that helps users track their daily progress across 5 key life areas: Health, Money, Job, Sociability, and Mental Health. Users speak for 1-3 minutes about their day, and receive weekly/monthly insights that reveal the progress they don't see in themselves.

## Core Value Proposition

Caly transforms daily voice reflections into meaningful progress insights. The app helps users:

- **Stay Aware**: Track daily progress across 5 key life areas
- **See Progress**: Get weekly/monthly reports that reveal hidden progress
- **Stay on Track**: Receive insights that help maintain momentum toward life goals
- **Self-Discovery**: Uncover patterns and trends you might not notice in your daily routine

## The 5 Key Life Areas

1. **Health & Wellness** - Physical well-being, exercise, sleep, nutrition
2. **Financial Growth** - Money decisions, spending habits, savings, investments
3. **Career & Work** - Job satisfaction, achievements, professional growth
4. **Social Connections** - Relationships, social interactions, networking
5. **Mental Health** - Emotional well-being, stress levels, mood patterns

## Features

- **Modern Design**: Clean, minimalist design focused on user experience
- **Voice Reflection**: Simple 1-3 minute daily voice recordings
- **AI Analysis**: Intelligent pattern recognition across all life areas
- **Progress Reports**: Weekly and monthly insights and summaries
- **Goal Tracking**: Set and monitor goals across all 5 areas
- **Responsive Layout**: Fully responsive design that works on all devices
- **Interactive Elements**: Smooth animations, hover effects, and scroll interactions
- **Email Collection**: Functional email forms with validation
- **Multiple Pages**: Home, Pricing, and Features pages
- **Accessibility**: Semantic HTML and keyboard navigation
- **Performance**: Optimized for fast loading and smooth performance

## Color Scheme

The landing page uses a carefully selected color palette that evokes confidence, calm, and positivity:

- **Primary Blue**: `#1E3A5F` - Main brand color for confidence and calm
- **Deep Blue**: `#264653` - Secondary brand color
- **Sky Blue**: `#457B9D` - Friendly and approachable accent
- **Mint Green**: `#2A9D8F` - Secondary color for positive energy
- **Turquoise**: `#4ECDC4` - Modern touch and call-to-action elements
- **Golden Yellow**: `#E9C46A` - Accent color for highlights
- **Soft Orange**: `#F4A261` - Warm accent color
- **Smoke White**: `#F5F5F5` - Clean background color
- **Dark Blue**: `#0B1D26` - Night mode option

## File Structure

```
voice_journal_landing/
├── index.html          # Main landing page
├── pricing.html        # Pricing page with different tiers
├── features.html       # Detailed features page
├── styles.css          # CSS styles and responsive design
├── script.js           # JavaScript for interactivity
└── README.md           # Project documentation
```

## Pages

1. **Home Page**: Main value proposition, how it works, and core features
2. **Pricing Page**: Different subscription tiers and FAQ
3. **Features Page**: Detailed breakdown of the 5 life areas and advanced features

## How It Works

1. **Share Your Day**: Spend 1-3 minutes speaking about your day across all 5 life areas
2. **AI Analysis**: Our AI analyzes your reflections and identifies patterns and progress
3. **Progress Insights**: Receive weekly and monthly reports that celebrate your wins and show your progress

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS Grid and Flexbox
- **JavaScript**: Vanilla JS for interactivity
- **Font Awesome**: Icons
- **Google Fonts**: Inter font family

## Getting Started

1. Clone or download the project files
2. Open `index.html` in your web browser
3. The page is ready to use!

## Despliegue en Vercel

Este proyecto es un sitio estático (HTML/CSS/JS) y está listo para Vercel. La raíz del repo es el directorio a publicar y no requiere build.

### Opción A: Conectar GitHub (recomendada)
1. Sube el proyecto a un repo en GitHub (incluye `vercel.json`).
2. En Vercel: New Project → importa tu repo.
3. Configuración:
   - Framework Preset: Other
   - Build Command: (vacío)
   - Output Directory: (vacío)
   - Root Directory: raíz del repo
4. Deploy. Cada `git push` a `main` (o a la rama seleccionada) desplegará automáticamente.

### Opción B: Vercel CLI
Requiere login la primera vez.

```bash
npm i -g vercel
vercel login
# Desde la carpeta del proyecto
vercel --prod --confirm
# O especificando ruta absoluta en macOS
# vercel --cwd "/Users/lleirgarcia/github_projects/voice_journal_landing" --prod --confirm
```

### Publicar cambios
- Con GitHub: haz commit y `git push` a la rama conectada; Vercel creará un nuevo deployment.
- Con CLI: vuelve a ejecutar `vercel --prod --confirm` desde la raíz del proyecto.

### Notas
- `vercel.json` incluye `"cleanUrls": true`, por lo que `/features` resolverá `features.html` y rutas similares sin extensión.
- Las rutas relativas usadas en `blog/` funcionan en producción siempre que se respete la estructura de carpetas.

## Customization

### Colors
Update the CSS custom properties in `styles.css` to change the color scheme:

```css
:root {
    --primary-blue: #1E3A5F;
    --deep-blue: #264653;
    --sky-blue: #457B9D;
    --mint-green: #2A9D8F;
    --turquoise: #4ECDC4;
    --golden-yellow: #E9C46A;
    --soft-orange: #F4A261;
    --smoke-white: #F5F5F5;
    --dark-blue: #0B1D26;
}
```

### Content
Edit the HTML files to update:
- Company name and logo
- Headlines and descriptions
- Feature descriptions
- Contact information

### Email Integration
To connect the email forms to your backend:

1. Update the `handleEmailSubmission` function in `script.js`
2. Replace the setTimeout simulation with actual API calls
3. Add proper error handling for your specific use case

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Optimized images and assets
- Minimal JavaScript for fast loading
- CSS animations for smooth interactions
- Responsive images and layouts

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

For questions or support, please contact the development team.
