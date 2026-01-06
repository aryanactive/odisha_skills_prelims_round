document.addEventListener('DOMContentLoaded', function() {
    // Simulated featured locations data (replace with actual data from backend)
    const featuredLocationsData = [
      { title: 'Fahrenheit 451', author: 'Ray Bradbury ', cover: 'book1.jpg' },
      { title: 'American Psycho', author: 'Bret Easton Ellis', cover: 'book2.jpg' },
      { title: 'Book 3', author: 'Author 3', cover: 'book3.jpg' }
    ];

    // Function to display featured locations
    function displayFeaturedLocations() {
      const featuredLocationsContainer = document.getElementById('featuredLocationsContainer');
  
      featuredLocationsData.forEach(Location => {
        const locationItem = document.createElement('div');
        locationItem.classList.add('location-item');
  
        const locationImage = document.createElement('img');
        locationImage.src = `images/${location.cover}`;
        locationImage.alt = `${location.title} by ${location.author}`;
  
        const locationInfo = document.createElement('div');
        locationInfo.classList.add('location-info');
        locationInfo.innerHTML = `<h3>${location.title}</h3><p>By ${location.author}</p>`;
  
        locationItem.appendChild(locationImage);
        locationItem.appendChild(locationInfo);
        featuredLocationsContainer.appendChild(locationItem);
      });
    }
  
    // Display featured locations when the user clicks the locations button
    displayFeaturedLocations();
  
    // Smooth scroll effect for "Shop Now" button
    const shopNowButton = document.querySelector('.btn');
    shopNowButton.addEventListener('click', function(event) {
      event.preventDefault();
      const section = document.getElementById('featuredLocations');
      window.scrollTo({
        top: section.offsetTop,
        behavior: 'smooth'
      });
    });
  });
  