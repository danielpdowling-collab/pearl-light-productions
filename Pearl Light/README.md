# Pearl Light Productions Website

A modern, professional website for Pearl Light Productions, a TV production company based in Abu Dhabi.

## Features

- **Landing Page**: Full-screen video background with company branding
- **Investor Portal**: Password-protected access (currently set to: 123456)
- **About Section**: Company information and vision
- **Shows Section**: 5 different TV shows with detailed information
- **Video Players**: Support for Canva and Adobe Spark video embedding
- **Script Readers**: PDF embedding with fullscreen capability
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## Shows Included

1. **KOWLOON** - Tokyo Vice meets Blade Runner
2. **ALL TIME HIGH** - The Big Short meets Dopesick
3. **CLARET** - Succession meets Fargo in Napa Valley
4. **THE ELIXIR** - State of Play meets Chernobyl
5. **RUSTY NICKELS** - American Gangster meets The Shield

## Setup Instructions

1. **Local Development**:
   ```bash
   # Navigate to the project directory
   cd "Pearl Light"
   
   # Start a local server (using Python)
   python -m http.server 8000
   
   # Or using Node.js (if you have it installed)
   npx http-server
   ```

2. **Access the Website**:
   - Open your browser and go to `http://localhost:8000`
   - The website should load with the landing video playing

## Adding Content

### Video Content
To add Canva or Adobe Spark videos, use the `embedVideo` function:

```javascript
// Example usage
PearlLight.embedVideo('kowloon-video', 'https://your-canva-video-url.com');
PearlLight.embedVideo('all-time-high-video', 'https://your-adobe-spark-url.com');
```

### Script PDFs
To add PDF scripts, use the `embedScript` function:

```javascript
// Example usage
PearlLight.embedScript('kowloon-script', 'https://your-pdf-url.com');
PearlLight.embedScript('all-time-high-script', 'https://your-pdf-url.com');
```

### Changing the Investor Password
Edit the `INVESTOR_PASSWORD` constant in `script.js`:

```javascript
const INVESTOR_PASSWORD = 'your-new-password';
```

## File Structure

```
Pearl Light/
├── index.html          # Main HTML file
├── styles.css          # CSS styling
├── script.js           # JavaScript functionality
├── README.md           # This file
└── Video/
    └── Pearl Light Deck Landing.mp4  # Landing video
```

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Mobile Optimization

- Responsive design that adapts to different screen sizes
- Touch-friendly navigation
- Optimized video playback for mobile devices
- Fullscreen script reading capability

## Future Enhancements

- Investor dashboard with detailed financial information
- Contact forms
- Newsletter signup
- Social media integration
- Blog section
- Multi-language support

## Technical Notes

- Built with vanilla HTML, CSS, and JavaScript
- No external dependencies required
- Uses modern CSS features like Grid and Flexbox
- Includes smooth animations and transitions
- SEO-friendly structure

## Support

For technical support or questions about the website, please contact the development team.
