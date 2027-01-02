import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import {
  CommissionNote,
  HotelsLink,
  ToursLink,
} from '@/components/partner-link';
import { Button } from '@/components/ui/button';
import type { Metadata } from 'next';
import { SITE_URL, pageMetadata } from '@/lib/site';

export const blogPosts = [
  {
    id: 13,
    slug: '2-day-tangier-itinerary-medina-kasbah-and-coast',
    title: '2 Day Tangier Itinerary: Medina, Kasbah, and Coast',
    author: 'Wanderwise AI',
    date: 'December 28, 2026',
    imageId: 'blog-tangier',
    imageHint: 'tangier port',
    excerpt:
      'A 2 day Tangier itinerary with our own photos: the medina, the Kasbah, the cliff tombs and Cap Spartel, plus prices, ferries, trains and taxis.',
    content: `
<p>Tangier sits where the Mediterranean meets the Atlantic, only an hour by fast ferry from Spain. In two days you can see the old town, the Kasbah, tombs cut into a cliff thousands of years ago, and the northwest corner of Africa. It’s also an easy first stop before you take the train further into Morocco.</p>

<p><em>All the photos in this guide were taken by Hamid, who runs Wanderwise, on his trip in August 2026. We checked prices and opening times on 28 December 2026. Not every place in Tangier has an official website with clear prices, so carry a little extra cash and check locally.</em></p>

<h2>The plan at a glance</h2>
<ul>
  <li><strong>Day 1:</strong> Grand Socco, the medina, the American Legation, the old cannons and the Kasbah</li>
  <li><strong>Day 2:</strong> Cap Spartel, the Caves of Hercules, the cliff tombs and Café Hafa</li>
</ul>

<h2>Check these days first</h2>
<ul>
  <li><strong>Tuesday:</strong> the Kasbah Museum is closed. If you arrive on a Tuesday, start with Day 2.</li>
  <li><strong>Saturday and Sunday:</strong> the American Legation closes at 3pm instead of 5pm.</li>
  <li><strong>Friday:</strong> some shops in the medina close around midday for prayers.</li>
  <li><strong>Ramadan:</strong> expected from about 8 February to 9 March 2027. Many cafés close during the day and museums may open for fewer hours.</li>
</ul>

<h2>Day 1: The medina and the Kasbah</h2>
<h3>Morning: Grand Socco and the medina</h3>
<p>Start at Grand Socco, the big square between the new city and the old one. Go through the arched gate called Bab el Fahs and you’re in the medina, the old walled town. Follow the main street downhill, past clothes, sweets, leather and lamps, to the small square called Petit Socco. It’s a good place to stop for mint tea.</p>
<p>Prices in small shops often aren’t marked. Ask the price first, offer less, and stay friendly. It’s fine to say no and walk away.</p>
<div class="not-prose my-8 grid gap-4 sm:grid-cols-2">
<figure>
  <img src="/blog/tangier-medina.jpg" alt="People walking past clothes stalls in the medina of Tangier" width="960" height="1200" loading="lazy" class="w-full rounded-lg" />
  <figcaption class="mt-2 text-sm text-muted-foreground">Inside the medina gate near Grand Socco. Photo: Hamid</figcaption>
</figure>
<figure>
  <img src="/blog/tangier-sweets.jpg" alt="Baskets of sweets, dried fruit and spices in a shop in Tangier" width="960" height="1200" loading="lazy" class="w-full rounded-lg" />
  <figcaption class="mt-2 text-sm text-muted-foreground">Sweets, nuts and dried fruit in a shop in the city centre. Photo: Hamid</figcaption>
</figure>
</div>
<h3>Midday: the American Legation</h3>
<p>This quiet museum is hidden in the south of the medina. The Sultan of Morocco gave the building to the United States in 1821, and it’s the only US National Historic Landmark in another country. Entry is 50 dirhams for visitors. It’s open from 10am to 5pm on weekdays and from 10am to 3pm at weekends. See the <a href="https://legation.org/infovisitor" target="_blank" rel="noopener noreferrer">museum’s website</a>.</p>
<h3>Afternoon: the old cannons and the Kasbah</h3>
<p>Walk to the terrace in front of the Great Mosque. Below it is Borj el Hajoui, an old fort with huge cannons still facing the sea. You can look from the terrace for free. Only Muslims can go inside the mosque.</p>
<figure class="not-prose my-8 mx-auto max-w-sm">
  <img src="/blog/tangier-cannons.jpg" alt="An old cannon in a stone courtyard above the seafront in Tangier" width="960" height="1200" loading="lazy" class="w-full rounded-lg" />
  <figcaption class="mt-2 text-sm text-muted-foreground">The cannons of Borj el Hajoui, seen from the terrace. Photo: Hamid</figcaption>
</figure>
<p>Then climb through the narrow streets to the Kasbah, the old fortress at the top of the medina. The Kasbah Museum is inside a former sultan’s palace, with courtyards, Roman finds and a garden. It’s usually open from 10am to 6pm and closed on Tuesdays. Most recent sources give 30 dirhams for an adult, but one says 60 for foreign visitors.</p>
<p>Finish at the gate in the Kasbah wall that opens towards the sea. On a clear day you can see Spain.</p>

<h2>Day 2: The coast, the caves and the cliff tombs</h2>
<h3>Morning: Cap Spartel and the Caves of Hercules</h3>
<p>Cap Spartel is the northwest corner of Africa, about 14 km from the city. Entry to the lighthouse, small museum and gardens is about 50 dirhams.</p>
<p>The Caves of Hercules are a short drive further along the coast. One opening to the sea looks like a map of Africa. The visit takes about 30 to 45 minutes and costs 80 dirhams for a foreign adult. Official hours are 9am to 5pm. Go early in summer, because it gets very busy.</p>
<p>The easiest way to see both is a taxi that waits for you. Expect about 200 to 400 dirhams for the whole car, there and back. Agree the full price before you get in.</p>
<h3>Afternoon: the cliff tombs and Café Hafa</h3>
<p>Back in the city, go to the Marshan area, a short walk from the Kasbah. Here you’ll find rock tombs cut into the cliff by people who lived in Tangier in Phoenician and Roman times. There are 98 in total. It’s free, and local families sit here to look at the sea. Watch your step, because the holes are open and there’s no fence around them.</p>
<figure class="not-prose my-8">
  <img src="/blog/tangier-tombs-close.jpg" alt="Ancient tombs cut into the rock in Marshan, Tangier" width="990" height="412" loading="lazy" class="w-full rounded-lg" />
  <figcaption class="mt-2 text-sm text-muted-foreground">Some of the rock tombs in Marshan. Photo: Hamid</figcaption>
</figure>
<p>Café Hafa is a few minutes away. It opened in 1921, and its terraces go down the hill towards the sea. Order mint tea and stay for the sunset.</p>
<h3>If you have more time</h3>
<p>Walk along the marina and the beach, or look at the shops in the new city around Place de France. On Boulevard Pasteur, the terrace with another row of cannons is a popular meeting place with a view of the port.</p>
<div class="not-prose my-8 grid gap-4 sm:grid-cols-2">
<figure>
  <img src="/blog/tangier-ceramics.jpg" alt="Green and orange Moroccan ceramics and brass lamps in a shop window" width="960" height="1200" loading="lazy" class="w-full rounded-lg" />
  <figcaption class="mt-2 text-sm text-muted-foreground">Ceramics and lamps near Place de France. Photo: Hamid</figcaption>
</figure>
<figure>
  <img src="/blog/tangier-stadium.jpg" alt="The oval Grand Stade de Tanger seen from an aeroplane" width="960" height="1200" loading="lazy" class="w-full rounded-lg" />
  <figcaption class="mt-2 text-sm text-muted-foreground">The Grand Stade de Tanger from the plane. Photo: Hamid</figcaption>
</figure>
</div>

<h2>Tips from Hamid, who runs Wanderwise</h2>
<p>These are the places I’d tell a friend to visit in Tangier:</p>
<ul>
  <li><strong>The historic medina and the Kasbah:</strong> see them on day 1.</li>
  <li><strong>The coast and its park:</strong> enjoy the sea views on day 2.</li>
  <li><strong>The city’s landmarks and squares:</strong> start with Grand Socco.</li>
</ul>
<p><strong>What to eat:</strong> I like eating fish in the medina, where there are several restaurants to choose from. Try the fish, the couscous and a tajine.</p>
<p><strong>The mistake to avoid:</strong> following people who offer help you didn’t ask for. Someone may offer to show you the way and then ask for money. Say “no, thank you” politely, keep walking, and use the map on your phone.</p>

<h2>How much does it cost?</h2>
<p>These are the main entry prices for one adult visiting from abroad. The total is about £17.</p>
<table>
  <thead><tr><th>What</th><th>Price</th></tr></thead>
  <tbody>
    <tr><td>Caves of Hercules</td><td>80 dirhams</td></tr>
    <tr><td>American Legation</td><td>50 dirhams</td></tr>
    <tr><td>Cap Spartel</td><td>About 50 dirhams</td></tr>
    <tr><td>Kasbah Museum</td><td>About 30 dirhams</td></tr>
    <tr><td><strong>Total</strong></td><td><strong>About 210 dirhams</strong></td></tr>
  </tbody>
</table>
<p>The medina, the cannon terrace, the cliff tombs and the seafront are all free. Take cash in dirhams, because small shops, taxis and ticket offices often don’t take cards.</p>

<h2>How to get to Tangier</h2>
<ul>
  <li><strong>By plane:</strong> the official taxi price from the airport to the city centre is 100 dirhams by day and 150 at night. Some drivers ask for more, so agree the price first.</li>
  <li><strong>By ferry from Spain:</strong> the crossing from Tarifa takes about an hour and arrives next to the old town. One-way tickets are usually between €27 and €70. Choose <strong>Tanger Ville</strong>. The other port, Tanger Med, is far from the city.</li>
  <li><strong>By train:</strong> the fast train Al Boraq links Tangier with Rabat in about 1 hour 20 minutes and Casablanca in 2 hours 10 minutes.</li>
</ul>
<p>Strong wind can delay or cancel the fast ferry, so don’t book a tight connection.</p>

<h2>Getting around the city</h2>
<p>The medina and the Kasbah are best on foot, but there are steep streets and steps, so wear good shoes. For longer trips, use the small blue taxis, called petits taxis. Ask the driver to use the meter. They only work inside the city.</p>

<h2>When to go</h2>
<p>Spring and autumn are the most comfortable. Summer is lively and full of families, and the sea breeze keeps Tangier cooler than cities inland such as Marrakech and Fes. For other parts of the country, see our guide to the <a href="/blog/best-time-to-visit-morocco-weather-seasons-and-travel-tips">best time to visit Morocco</a>.</p>

<h2>Common questions</h2>
<h3>Can I visit Tangier in one day from Spain?</h3>
<p>Yes. Take an early ferry from Tarifa and do Day 1 of this plan. Check the time of the last ferry back before you leave the port.</p>
<h3>Do I need a visa for Morocco?</h3>
<p>Visitors from the UK, the United States and the EU can stay up to 90 days without a visa. Your passport must be valid, so check the <a href="https://www.gov.uk/foreign-travel-advice/morocco/entry-requirements" target="_blank" rel="noopener noreferrer">official entry rules</a> before you book.</p>
<h3>Can I use this plan for my own dates?</h3>
<p>Yes. You can <a href="/itinerary-builder?destination=Tangier">make your own Tangier itinerary</a> with Wanderwise AI, then move or replace any activity.</p>
`,
  },
  {
    id: 1,
    slug: 'top-10-hidden-gems-in-southeast-asia',
    title: '3 Hidden Gems in Southeast Asia',
    author: 'Wanderwise AI',
    date: 'June 1, 2024',
    imageId: 'blog-post-1',
    imageHint: 'tropical beach',
    excerpt:
      'Forget the crowded tourist traps. We’re taking you off the beaten path to discover the most breathtaking, undiscovered spots in Southeast Asia.',
    content: `
<p>Forget the crowded tourist traps. We’re taking you off the beaten path to discover the most breathtaking, undiscovered spots in Southeast Asia. From secluded beaches to ancient temples hidden in the jungle, get ready for an adventure you'll never forget.</p>

<h2>1. Koh Rong, Cambodia</h2>
<p>An island paradise with pristine beaches and a laid-back vibe. Perfect for disconnecting and enjoying nature.</p>

<h2>2. Ha Giang Loop, Vietnam</h2>
<p>A spectacular motorbike journey through some of Northern Vietnam's most dramatic mountain scenery.</p>

<h2>3. Luang Prabang, Laos</h2>
<p>A charming city with a mix of colonial architecture, Buddhist temples, and stunning natural beauty.</p>
`,
  },
  {
    id: 2,
    slug: 'how-ai-is-revolutionizing-your-travel-planning',
    title: 'How AI is Revolutionizing Your Travel Planning',
    author: 'Wanderwise AI',
    date: 'May 25, 2024',
    imageId: 'blog-post-2',
    imageHint: 'travel planning',
    excerpt:
      'Curious about the magic behind your perfect itinerary? Dive into how Wanderwise AI uses cutting-edge technology to craft your dream vacation.',
    content: `
<p>Curious about the magic behind your perfect itinerary? Dive into how Wanderwise AI uses cutting-edge technology to craft your dream vacation.</p>

<h2>Personalized Recommendations</h2>
<p>Our AI analyzes your interests, budget, and travel style to suggest destinations and activities tailored just for you.</p>

<h2>Effortless Itineraries</h2>
<p>Say goodbye to hours of research. Wanderwise AI generates detailed, day-by-day plans in seconds, with links to each place on Google Maps.</p>
`,
  },
  {
    id: 3,
    slug: 'a-foodies-guide-to-street-food-in-mexico-city',
    title: "A Foodie's Guide to Street Food in Mexico City",
    author: 'Wanderwise AI',
    date: 'May 18, 2024',
    imageId: 'blog-post-3',
    imageHint: 'mexican food',
    excerpt:
      "From tacos al pastor to mouth-watering tamales, we've compiled the ultimate guide to eating your way through one of the world's great food capitals.",
    content: `
<p>From tacos al pastor to mouth-watering tamales, we've compiled the ultimate guide to eating your way through one of the world's great food capitals.</p>

<h2>Must-Try Tacos</h2>
<p>Don't miss the iconic Tacos al Pastor, slow-cooked carnitas, and fresh fish tacos from street-side vendors.</p>

<h2>Beyond Tacos</h2>
<p>Explore the world of tamales, tlayudas, and esquites for a true taste of Mexican street cuisine.</p>
`,
  },
  {
    id: 4,
    slug: 'paris-france-the-ultimate-cultural-getaway',
    title: '3 Day Paris Itinerary: What to See, Book, and Skip',
    author: 'Wanderwise AI',
    date: 'June 15, 2024',
    updated: 'December 28, 2026',
    imageId: 'blog-post-4',
    imageHint: 'paris france',
    excerpt:
      'A 3 day Paris itinerary for first-time visitors: what to see each day, what to book, which museums close when, real costs and how to get around.',
    content: `
<p>Three days is enough for the big sights of Paris if you plan around two things: which museums are closed on which day, and what you need to book. This plan groups everything by area, so you spend your time in Paris and not on the metro.</p>

<p><em>We checked the prices and opening times below on 28 December 2026, using official sources where we could. Prices are for 2027 where they were already published. They change often, so follow the links before you book.</em></p>

<h2>The plan at a glance</h2>
<ul>
  <li><strong>Day 1:</strong> Notre-Dame, Sainte-Chapelle, the Latin Quarter, Luxembourg Gardens and the Marais</li>
  <li><strong>Day 2:</strong> the Louvre, Tuileries Garden, the Champs-Élysées and the Arc de Triomphe</li>
  <li><strong>Day 3:</strong> Montmartre, Musée d’Orsay and the Eiffel Tower</li>
</ul>

<h2>Which day should you do first?</h2>
<p>The two most famous museums close on different days, so check this before you fix your plan:</p>
<ul>
  <li><strong>The Louvre</strong> is closed on Tuesdays. It stays open until 9pm on Wednesdays and Fridays.</li>
  <li><strong>Musée d’Orsay</strong> is closed on Mondays. It stays open until 9.45pm on Thursdays.</li>
</ul>
<table>
  <thead><tr><th>Your trip</th><th>Best order</th></tr></thead>
  <tbody>
    <tr><td>Tuesday to Thursday</td><td>Day 1, Day 2, Day 3. You get both late openings.</td></tr>
    <tr><td>Friday to Sunday</td><td>Day 2, Day 1, Day 3. The Louvre is open late on Friday.</td></tr>
    <tr><td>Saturday to Monday</td><td>Day 3, Day 1, Day 2. Orsay is closed on Monday.</td></tr>
  </tbody>
</table>

<h2>What to book before you go</h2>
<ul>
  <li><strong>The Louvre:</strong> book a time on the <a href="https://www.louvre.fr/en/visit/hours-admission" target="_blank" rel="noopener noreferrer">official website</a>. Until 4 January 2027, almost every visitor must have a booking.</li>
  <li><strong>Eiffel Tower:</strong> book on the <a href="https://www.toureiffel.paris/en/rates-opening-times" target="_blank" rel="noopener noreferrer">official website</a>. The top floor is due to be closed from 4 January to 5 February 2027, but you can still go to the second floor.</li>
  <li><strong>Sainte-Chapelle and Musée d’Orsay:</strong> choose a time online before you go.</li>
  <li><strong>Notre-Dame:</strong> entry is free. You can reserve a free time on the <a href="https://www.notredamedeparis.fr/en/" target="_blank" rel="noopener noreferrer">cathedral’s website</a>, usually up to two days before. You can also queue without one.</li>
</ul>
<p><strong>Coming from outside the EU?</strong> Border officers may take your photo and fingerprints the first time you enter. A new online travel permit called ETIAS is planned for between April and June 2027. It hasn’t started yet, so don’t pay any website for one now. Check the <a href="https://travel-europe.europa.eu/etias_en" target="_blank" rel="noopener noreferrer">official EU website</a> before you travel.</p>

<h2>Day 1: Notre-Dame, the Latin Quarter and the Marais</h2>
<h3>Morning: Notre-Dame and Sainte-Chapelle</h3>
<p>Start at Notre-Dame as early as you can. The cathedral reopened in December 2024 after the fire of 2019, and you can go inside again. It opens at about 8am on weekdays and 8.15am at weekends. Climbing the towers is separate, costs €16 and must be booked online.</p>
<p>Then walk five minutes to <a href="https://www.sainte-chapelle.fr/en" target="_blank" rel="noopener noreferrer">Sainte-Chapelle</a>, a small chapel with walls of coloured glass. It looks best when the sun is out. Everyone goes through a security check, so arrive early for your time.</p>
<h3>Afternoon: Latin Quarter and Luxembourg Gardens</h3>
<p>Cross the river to the Latin Quarter for lunch. Walk past the Panthéon to Luxembourg Gardens, where you can sit by the pond like people who live here do. The gardens are free.</p>
<h3>Evening: the Marais</h3>
<p>Take the metro to the Marais for narrow streets, small shops and dinner. Place des Vosges, one of the oldest squares in Paris, is a lovely place to start.</p>

<h2>Day 2: The Louvre and the Champs-Élysées</h2>
<h3>Morning: the Louvre</h3>
<p>Book the first time of the day, at 9am, and allow about three hours. The museum is far too big to see in one visit, so choose a few things. The Mona Lisa, the Venus de Milo and the Winged Victory of Samothrace are in the same part of the museum, so many people see those first.</p>
<p>Staff strikes sometimes close the Louvre or make it open late. Check its website on the morning of your visit.</p>
<h3>Afternoon: Tuileries Garden to the Arc de Triomphe</h3>
<p>Walk through the Tuileries Garden to Place de la Concorde, then up the Champs-Élysées. It’s about 3.5 km from the Louvre to the Arc de Triomphe, and metro line 1 follows the same route if you get tired.</p>
<p>If you’d like the view, climb the <a href="https://www.paris-arc-de-triomphe.fr/en" target="_blank" rel="noopener noreferrer">Arc de Triomphe</a>. In 2026 a ticket cost €16 or €22 depending on the season. Use the tunnel under the road to reach it, and never cross the traffic.</p>
<h3>Evening: a boat on the Seine</h3>
<p>A river cruise is an easy way to rest your feet and see the city lit up at night. Several companies leave from near Pont de l’Alma and the Eiffel Tower.</p>

<h2>Day 3: Montmartre, Orsay and the Eiffel Tower</h2>
<h3>Morning: Montmartre</h3>
<p>Go to Sacré-Cœur before 10am, when the streets are still quiet. The church is free and opens at 6.30am. The view from the steps is one of the best in Paris, and it’s free too. Then walk through the small streets around Place du Tertre.</p>
<h3>Afternoon: Musée d’Orsay</h3>
<p>Take metro line 12 straight from Abbesses to Solférino, close to the <a href="https://www.musee-orsay.fr/en/visit" target="_blank" rel="noopener noreferrer">Musée d’Orsay</a>. This old railway station holds famous paintings by Monet, Renoir, Degas and Van Gogh. It’s smaller than the Louvre, and two hours is enough for most people. Last entry is at 5pm, or 9pm on Thursdays.</p>
<h3>Evening: the Eiffel Tower</h3>
<p>Take RER line C from Musée d’Orsay to Champ de Mars Tour Eiffel, or walk beside the river for about 35 minutes. Book a time close to sunset if you can. After dark, the tower sparkles for a few minutes at the start of every hour. The best free view is from Trocadéro, across the river.</p>

<h2>How much does it cost?</h2>
<p>Some places charge more if you aren’t a citizen or resident of a country in the European Economic Area (EEA). Most visitors from the UK and the United States pay the higher price. These are prices for one adult, without your hotel, flights or food:</p>
<table>
  <thead><tr><th>What</th><th>EEA</th><th>Others</th></tr></thead>
  <tbody>
    <tr><td>The Louvre</td><td>€22.00</td><td>€32.00</td></tr>
    <tr><td>Sainte-Chapelle</td><td>€16.00</td><td>€22.00</td></tr>
    <tr><td>Musée d’Orsay</td><td>€16.00</td><td>€16.00</td></tr>
    <tr><td>Eiffel Tower, second floor by lift, from 11 January 2027</td><td>€24.10</td><td>€24.10</td></tr>
    <tr><td>About 8 metro tickets</td><td>€20.80</td><td>€20.80</td></tr>
    <tr><td><strong>Total</strong></td><td><strong>€98.90</strong></td><td><strong>€114.90</strong></td></tr>
  </tbody>
</table>
<p>The lift to the top of the Eiffel Tower costs €37.70 from 11 January 2027. The stairs to the second floor cost €15.20.</p>
<p><strong>On a tight budget?</strong> Notre-Dame, Sacré-Cœur, Luxembourg Gardens, the Tuileries and the view from Trocadéro are all free. Children under 18 get into the Louvre and Orsay for free. So do people under 26 who live in the EEA.</p>

<h2>Getting around Paris</h2>
<ul>
  <li><strong>Metro:</strong> one ticket costs €2.60 from 1 January 2027.</li>
  <li><strong>Bus and tram:</strong> €2.10 a ticket.</li>
  <li><strong>How to buy:</strong> put tickets on your phone, or on a plastic Navigo Easy card that costs €2. Each traveller needs their own.</li>
  <li><strong>Day ticket:</strong> Navigo Jour costs €12.60, so it’s only cheaper if you take five or more metro trips in a day. It doesn’t cover the airports.</li>
  <li><strong>From the airport:</strong> a train or metro ticket from Charles de Gaulle or Orly costs €14.90.</li>
</ul>

<h2>What if it rains?</h2>
<ul>
  <li><strong>Day 1:</strong> swap Luxembourg Gardens for the Musée Carnavalet in the Marais. It tells the story of Paris, and the main collection is free.</li>
  <li><strong>Day 2:</strong> stay longer in the Louvre, then explore the covered shopping passages nearby, such as Galerie Vivienne.</li>
  <li><strong>Day 3:</strong> go to Orsay first and save Montmartre for when it’s dry.</li>
</ul>

<h2>Where to stay</h2>
<p>For a first visit, the Marais, the Latin Quarter and Saint-Germain are central and good for walking. Areas further out, such as the 11th and 12th arrondissements, often cost less and still have good metro links. See our guide to the <a href="/blog/best-hotels-in-paris">best areas and hotels in Paris</a>.</p>

<h2>Common questions</h2>
<h3>Are three days enough for Paris?</h3>
<p>Yes, for the main sights. With a fourth day, visit the Palace of Versailles, which is closed on Mondays.</p>
<h3>Is the Centre Pompidou open?</h3>
<p>No. The building is closed for major works until 2030.</p>
<h3>What should I skip if I’m short of time?</h3>
<p>Choose either the Louvre or Musée d’Orsay, not both. If you love paintings and don’t like crowds, choose Orsay.</p>
<h3>Can I change this plan?</h3>
<p>Of course. You can <a href="/itinerary-builder?destination=Paris">make your own Paris itinerary</a> with Wanderwise AI for your dates, budget and interests, then move or replace any activity.</p>
`,
  },
  {
    id: 5,
    slug: 'a-journey-through-time-in-rome-italy',
    title: 'First Time in Rome: What to See, Book, and Pay',
    author: 'Wanderwise AI',
    date: 'June 18, 2024',
    updated: 'December 28, 2026',
    imageId: 'blog-post-5',
    imageHint: 'rome italy',
    excerpt:
      'A first-time guide to Rome: the Colosseum, the Vatican, the Pantheon and the Trevi Fountain, with current ticket prices, closing days and booking tips.',
    content: `
<p>Rome’s most famous sights are close together, but several of them now need a ticket or a booking that older guides don’t mention. This guide covers what to see, what to book first and what it costs.</p>

<p><em>We checked the prices and opening times below on 28 December 2026, using official sources where we could. They change often, so follow the links before you book.</em></p>

<h2>What to book before you go</h2>
<ul>
  <li><strong>Colosseum:</strong> tickets have your name on them and a fixed time. They go on sale 30 days ahead on the <a href="https://colosseo.it/en/" target="_blank" rel="noopener noreferrer">official website</a>. Bring ID.</li>
  <li><strong>Vatican Museums:</strong> book on the <a href="https://www.museivaticani.va/content/museivaticani/en.html" target="_blank" rel="noopener noreferrer">official website</a> to miss the long ticket queue.</li>
  <li><strong>Galleria Borghese:</strong> every visitor must book, even with a free ticket. It’s closed on Mondays.</li>
</ul>

<h2>Ancient Rome</h2>
<h3>The Colosseum, Roman Forum and Palatine Hill</h3>
<p>One ticket covers all three for €18 and is valid for 24 hours. See the Colosseum at your booked time, then walk through the Forum, once the centre of the Roman Empire, and up Palatine Hill for the view. Allow about four hours. In winter the Colosseum closes at 4.30pm.</p>
<h3>The Pantheon</h3>
<p>This temple is almost 2,000 years old, and light still comes in through the round hole in its roof. It isn’t free any more. A ticket costs €7 since July 2026.</p>

<h2>The Vatican</h2>
<p>The Vatican Museums end with Michelangelo’s Sistine Chapel. From 1 January 2027 a ticket costs €22, or €27 if you book online. They’re closed on Sundays, except the last Sunday of the month, when entry is free and very busy.</p>
<p>St Peter’s Basilica is separate and free, but expect a security queue. Cover your shoulders and knees, or you may not be allowed in.</p>

<h2>Trevi Fountain and the old centre</h2>
<p>You can still look at the Trevi Fountain from the square for free. To go down to the water and throw a coin, visitors now pay €2. This applies from 9am to 10pm, or from 11.30am on Mondays and Fridays. Early in the morning is quieter.</p>
<p>From there you can walk to the Spanish Steps, the Pantheon and Piazza Navona. Finish across the river in Trastevere for dinner.</p>

<h2>How much does it cost?</h2>
<p>These are prices for one adult:</p>
<table>
  <thead><tr><th>What</th><th>Price</th></tr></thead>
  <tbody>
    <tr><td>Vatican Museums, booked online</td><td>€27</td></tr>
    <tr><td>Colosseum, Forum and Palatine Hill</td><td>€18</td></tr>
    <tr><td>Pantheon</td><td>€7</td></tr>
    <tr><td>Trevi Fountain, close to the water</td><td>€2</td></tr>
    <tr><td><strong>Total</strong></td><td><strong>€54</strong></td></tr>
  </tbody>
</table>

<h2>Getting around Rome</h2>
<ul>
  <li><strong>Metro, bus and tram:</strong> €1.50 for 100 minutes, with one metro trip. Tap a bank card or phone and you pay at most €8.50 in 24 hours.</li>
  <li><strong>From Fiumicino Airport:</strong> the Leonardo Express train takes 32 minutes and costs €14.</li>
  <li><strong>On foot:</strong> the old streets are uneven, so wear comfortable shoes.</li>
</ul>

<h2>Good to know</h2>
<ul>
  <li><strong>Free water:</strong> small street fountains called nasoni have clean, cold drinking water. Bring a bottle.</li>
  <li><strong>Aperitivo:</strong> an early evening drink usually comes with snacks. Some bars offer a buffet, but don’t expect it everywhere.</li>
  <li><strong>Free first Sunday:</strong> many state museums and sites are free on the first Sunday of the month. Queues are long.</li>
</ul>
<p>Ready to plan? <a href="/itinerary-builder?destination=Rome">Make your own Rome itinerary</a> with Wanderwise AI for your dates, budget and interests, then move or replace any activity.</p>
`,
  },
  {
    id: 6,
    slug: 'kyoto-japan-a-serene-escape-into-tradition',
    title: 'First Time in Kyoto: Temples, Local Rules, and Costs',
    author: 'Wanderwise AI',
    date: 'June 21, 2024',
    updated: 'December 28, 2026',
    imageId: 'blog-post-6',
    imageHint: 'kyoto japan',
    excerpt:
      'A first-time guide to Kyoto: Fushimi Inari, Kinkaku-ji, Kiyomizu-dera and Gion, with ticket prices, new taxes and bus fares, and rules visitors should know.',
    content: `
<p>Kyoto was Japan’s capital for more than a thousand years, and its temples and old streets are the reason most people come. It’s also very busy, and the city has new rules, taxes and prices for visitors. Here’s what to see and how to be a good guest.</p>

<p><em>We checked the prices and opening times below on 28 December 2026, using official sources where we could. They change often, so follow the links before you book.</em></p>

<h2>The sights to see first</h2>
<h3>Fushimi Inari Shrine</h3>
<p>Thousands of orange-red gates climb the hill behind this shrine. It’s free and always open. Go before 8am or after dinner, and keep walking uphill, because most people turn back early.</p>
<h3>Kiyomizu-dera Temple</h3>
<p>This temple is famous for its large wooden stage above the trees. It opens at 6am and costs 500 yen. Early morning is the best time to see it, before the streets below fill with visitors.</p>
<h3>Kinkaku-ji, the Golden Pavilion</h3>
<p>The top two floors are covered in gold leaf and reflected in the pond. It’s open from 9am to 5pm and costs 500 yen. The visit takes less than an hour.</p>
<h3>Arashiyama</h3>
<p>The bamboo path is free and short. Go as early as you can, then stay for the river, the temples and the hills around it.</p>

<h2>Gion: please read this first</h2>
<p>Gion is the old district where geiko and maiko, Kyoto’s traditional performers, live and work. The small private streets are closed to visitors, with a fine of 10,000 yen shown on the signs. You can walk on the main streets, such as Hanamikoji.</p>
<p>Don’t stop, touch, follow or photograph geiko or maiko without permission. They’re on their way to work. If you’d like to see them perform, book a show such as the one at Gion Corner. The <a href="https://kyoto.travel/en/responsible-travel/gion-manner-message-from-southern-gionmachi/" target="_blank" rel="noopener noreferrer">local residents’ message to visitors</a> explains the rules.</p>

<h2>Food in Kyoto</h2>
<ul>
  <li><strong>Nishiki Market:</strong> a narrow covered street with more than 100 shops. Eat at the shop where you bought your food, not while you walk.</li>
  <li><strong>Kaiseki:</strong> a traditional meal of many small dishes. Lunch usually costs much less than dinner.</li>
</ul>

<h2>How much does it cost?</h2>
<p>These are prices for one adult. Fushimi Inari and the bamboo path are free.</p>
<table>
  <thead><tr><th>What</th><th>Price</th></tr></thead>
  <tbody>
    <tr><td>Nijo Castle, with the palace</td><td>1,300 yen</td></tr>
    <tr><td>Kiyomizu-dera</td><td>500 yen</td></tr>
    <tr><td>Kinkaku-ji</td><td>500 yen</td></tr>
    <tr><td><strong>Total</strong></td><td><strong>2,300 yen</strong></td></tr>
  </tbody>
</table>
<p><strong>Hotel tax:</strong> since March 2026, visitors pay between 200 and 10,000 yen per person per night, depending on the room price. Most ordinary hotels are at the lower end.</p>

<h2>Getting around Kyoto</h2>
<ul>
  <li><strong>Trains and subway first:</strong> they’re faster than the buses, which are often full.</li>
  <li><strong>City buses:</strong> a ride costs 230 yen now. The city has approved a price of 360 yen for visitors, starting some time after April 2027.</li>
  <li><strong>One-day subway and bus pass:</strong> 1,100 yen now. This will go up too.</li>
  <li><strong>Bicycles:</strong> the centre is mostly flat, but only park in official bicycle parking. Police can now fine cyclists for breaking traffic rules.</li>
  <li><strong>Large bags:</strong> leave them at your hotel or the station, not on a city bus.</li>
</ul>

<h2>At temples and shrines</h2>
<p>Speak quietly, take off your shoes where you’re asked to, and look for signs before you take photos. Many buildings don’t allow photos inside.</p>
<p>Ready to plan? <a href="/itinerary-builder?destination=Kyoto">Make your own Kyoto itinerary</a> with Wanderwise AI for your dates, budget and interests, then move or replace any activity.</p>
`,
  },
  {
    id: 7,
    slug: 'lisbon-portugal-the-vibrant-coastal-capital',
    title: 'First Time in Lisbon: Sights, Trams, and What’s Closed',
    author: 'Wanderwise AI',
    date: 'June 24, 2024',
    updated: 'December 28, 2026',
    imageId: 'blog-post-7',
    imageHint: 'lisbon portugal',
    excerpt:
      'A first-time guide to Lisbon: Alfama, Belém, Tram 28 and Sintra, with current ticket prices, closing days and the lifts and funiculars that are not running.',
    content: `
<p>Lisbon is a city of hills, tiles, old trams and river views. Some things have changed since many guides were written: the famous funiculars aren’t running, Belém Tower needs a booked time, and several tickets cost more.</p>

<p><em>We checked the prices and opening times below on 28 December 2026, using official sources where we could. They change often, so follow the links before you book.</em></p>

<h2>What’s closed right now</h2>
<p>The Glória, Bica and Lavra funiculars and the Santa Justa lift have been closed since a serious accident on the Glória line in September 2025. There’s no opening date yet. Walk, or take a bus or tram up the hills.</p>

<h2>Alfama and the old hills</h2>
<p>Alfama is the oldest part of Lisbon, with narrow streets that are best explored on foot. São Jorge Castle, at the top, costs €17 and has wide views over the city. For a free view, go to Miradouro da Senhora do Monte at sunset.</p>
<h3>Tram 28</h3>
<p>The yellow Tram 28 goes through Graça, Alfama, Baixa and Estrela. It’s a normal city tram, and it gets very full. Go early in the morning, start at Martim Moniz or Campo de Ourique, and keep your phone and wallet safe, because pickpockets use this line.</p>
<p>A ticket bought on the tram costs €3.30. With a €0.50 navegante card loaded with credit, called “zapping”, the same ride costs €1.72.</p>

<h2>Belém</h2>
<ul>
  <li><strong>Belém Tower:</strong> it reopened in May 2026 after repairs. Tickets cost €15 and you must choose a time.</li>
  <li><strong>Jerónimos Monastery:</strong> the cloister costs €18. The church next to it is free.</li>
  <li><strong>Pastéis de Belém:</strong> this bakery has sold its custard tarts since 1837. The takeaway queue moves quickly.</li>
</ul>
<p>The tower and the monastery are both closed on Mondays, so visit Belém on another day.</p>

<h2>Food and music</h2>
<ul>
  <li><strong>Time Out Market:</strong> many Lisbon restaurants under one roof. It’s easiest outside normal meal times.</li>
  <li><strong>Fado:</strong> traditional Portuguese songs, often sad and beautiful. Alfama and Bairro Alto have small fado restaurants. Check the price before you sit down, and stay quiet during the songs.</li>
</ul>

<h2>Day trip to Sintra</h2>
<p>The train from Rossio station takes about 40 minutes. For Pena Palace, the palace and park cost €20 and the park alone costs €12. Your ticket has a fixed time for the palace door, and late visitors aren’t let in. The walk from the park gate takes about 30 minutes, so arrive early. Book on the <a href="https://www.parquesdesintra.pt/en/" target="_blank" rel="noopener noreferrer">official website</a>.</p>

<h2>How much does it cost?</h2>
<p>These are prices for one adult in the city:</p>
<table>
  <thead><tr><th>What</th><th>Price</th></tr></thead>
  <tbody>
    <tr><td>Jerónimos Monastery</td><td>€18.00</td></tr>
    <tr><td>São Jorge Castle</td><td>€17.00</td></tr>
    <tr><td>Belém Tower</td><td>€15.00</td></tr>
    <tr><td>Metro, bus and tram for 24 hours</td><td>€7.25</td></tr>
    <tr><td><strong>Total</strong></td><td><strong>€57.25</strong></td></tr>
  </tbody>
</table>

<h2>Getting around Lisbon</h2>
<ul>
  <li><strong>From the airport:</strong> the red metro line goes into the city. A single ticket costs €1.90.</li>
  <li><strong>24-hour ticket:</strong> €7.25 for the metro, buses and trams, including Tram 28.</li>
  <li><strong>Shoes:</strong> the stone pavements are steep and get slippery in the rain.</li>
</ul>
<p>Ready to plan? <a href="/itinerary-builder?destination=Lisbon">Make your own Lisbon itinerary</a> with Wanderwise AI for your dates, budget and interests, then move or replace any activity.</p>
`,
  },
  {
    id: 8,
    slug: 'cairo-egypt-gateway-to-ancient-wonders',
    title: 'First Time in Cairo: Pyramids, Museums, and Costs',
    author: 'Wanderwise AI',
    date: 'June 28, 2024',
    updated: 'December 28, 2026',
    imageId: 'blog-post-8',
    imageHint: 'cairo egypt',
    excerpt:
      'A first-time guide to Cairo: the new entrance to the Pyramids, the Grand Egyptian Museum, the royal mummies and old Cairo, with current ticket prices.',
    content: `
<p>Cairo has changed a lot for visitors. The Grand Egyptian Museum is now fully open, the Pyramids have a new entrance, and Tutankhamun’s treasures have moved. Here’s how to plan a first visit.</p>

<p><em>We checked the prices and opening times below on 28 December 2026, using official sources where we could. They change often, so follow the links before you book.</em></p>

<h2>Before you go</h2>
<ul>
  <li><strong>Visa:</strong> most visitors need one. A single-entry tourist e-visa costs $30 on the <a href="https://visa2egypt.gov.eg/eVisa/FAQ" target="_blank" rel="noopener noreferrer">official Egyptian website</a>. The fee may change in 2027, and your passport must be valid for at least 6 months after you arrive.</li>
  <li><strong>Safety advice:</strong> read your government’s travel advice first. For the UK, that’s <a href="https://www.gov.uk/foreign-travel-advice/egypt" target="_blank" rel="noopener noreferrer">GOV.UK</a>.</li>
  <li><strong>Bring a bank card:</strong> the Pyramids ticket office doesn’t take cash. Keep small notes for tips.</li>
</ul>

<h2>The Pyramids of Giza and the Sphinx</h2>
<p>The main entrance is now the Great Gate on the Fayoum road, not the old gate near the Sphinx. Some drivers still go to the wrong place, so check before you set off. A ticket costs 700 Egyptian pounds and includes the electric buses between the pyramids. Going inside the Great Pyramid costs 1,500 pounds more.</p>
<p>Arrive when it opens, at about 7am, when it’s cooler and quieter. The last entry is at about 4pm.</p>
<p><strong>Camel and horse rides:</strong> agree the full price, including getting off, before you get on. Be careful with “free” photos and gifts, because you’ll often be asked for money afterwards. Buy tickets only at the entrance or on the <a href="https://egymonuments.com/" target="_blank" rel="noopener noreferrer">official website</a>.</p>

<h2>The museums</h2>
<ul>
  <li><strong>Grand Egyptian Museum:</strong> close to the Pyramids, with all of Tutankhamun’s treasures, including the gold mask. A ticket costs 1,830 pounds and has a fixed time. Allow at least half a day.</li>
  <li><strong>National Museum of Egyptian Civilization:</strong> this is where you’ll find the royal mummies, including Ramses II. The ticket costs 550 pounds and includes the mummies.</li>
  <li><strong>Egyptian Museum, Tahrir Square:</strong> the historic museum is still open and full of statues, coffins and jewellery, but Tutankhamun’s treasures aren’t there any more. It costs 550 pounds.</li>
</ul>

<h2>Saqqara and Memphis</h2>
<p>Saqqara is home to the Step Pyramid of Djoser, which is older than the Pyramids of Giza. It’s much quieter, and a ticket costs 600 pounds. You can combine it with Memphis, the ancient capital, in one day with a driver.</p>

<h2>Old Cairo</h2>
<ul>
  <li><strong>Coptic Cairo:</strong> the Hanging Church and the other old churches are free. The Coptic Museum costs 280 pounds.</li>
  <li><strong>Historic Cairo:</strong> see the Mosque of Sultan Hassan and Al-Azhar Mosque, then walk to the market.</li>
  <li><strong>Khan el-Khalili:</strong> a huge market for lamps, spices and gifts. Ask the price, offer less, and smile. It’s fine to walk away.</li>
</ul>

<h2>How much does it cost?</h2>
<p>These are prices for one adult visiting from abroad. The total is about €60.</p>
<table>
  <thead><tr><th>What</th><th>Price</th></tr></thead>
  <tbody>
    <tr><td>Grand Egyptian Museum</td><td>1,830 pounds</td></tr>
    <tr><td>Pyramids of Giza, outside only</td><td>700 pounds</td></tr>
    <tr><td>Museum of Egyptian Civilization</td><td>550 pounds</td></tr>
    <tr><td>Egyptian Museum, Tahrir Square</td><td>550 pounds</td></tr>
    <tr><td><strong>Total</strong></td><td><strong>3,630 pounds</strong></td></tr>
  </tbody>
</table>

<h2>Good to know</h2>
<ul>
  <li><strong>Traffic:</strong> short trips can take a long time. Do Giza and the Grand Egyptian Museum on the same day.</li>
  <li><strong>Transport:</strong> Uber and Careem show you the price before you travel. The metro is useful for Tahrir Square and Coptic Cairo.</li>
  <li><strong>Clothes:</strong> cover your shoulders and knees at mosques and churches. Women may need a scarf for their hair in mosques.</li>
  <li><strong>Ramadan:</strong> expected from about 8 February to 9 March 2027. Many places close earlier.</li>
</ul>
<p>Ready to plan? <a href="/itinerary-builder?destination=Cairo">Make your own Cairo itinerary</a> with Wanderwise AI for your dates, budget and interests, then move or replace any activity.</p>
`,
  },
  {
    id: 9,
    slug: 'best-time-to-visit-morocco-weather-seasons-and-travel-tips',
    title: 'Best Time to Visit Morocco: Weather, Seasons, and Travel Tips',
    author: 'Wanderwise AI',
    date: 'April 4, 2026',
    imageId: 'blog-morocco',
    imageHint: 'morocco desert',
    excerpt:
      'Planning a trip to Morocco? Here is the best time to visit Morocco for cities, desert tours, beaches, and cultural travel, with practical seasonal tips.',
    content: `
<p>Morocco is one of the most rewarding destinations in North Africa, but the best time to visit depends on the kind of trip you want. Some travelers want cool temperatures for walking through medinas, others want a Sahara adventure, and many want a mix of cities, coast, and food. Choosing the right season can make your itinerary much more enjoyable.</p>

<h2>Spring is one of the best times to visit Morocco</h2>
<p>March to May is often the sweet spot for most travelers. Cities like Marrakech, Fes, Rabat, and Chefchaouen are more comfortable for walking, gardens are greener, and desert trips are still pleasant. Spring works especially well if you want a balanced Morocco itinerary with culture, day trips, and sightseeing.</p>

<h2>Autumn is excellent for cities and desert travel</h2>
<p>September to November is another great period. Summer heat starts to ease, and many visitors prefer autumn for trips that include Marrakech, the Atlas Mountains, and Merzouga desert camps. If your goal is a classic Morocco route with riads, souks, and desert sunsets, autumn is a strong choice.</p>

<h2>Summer can be hot but still works for some destinations</h2>
<p>June to August can be intense in inland cities, especially Marrakech and Fes. However, summer still works well for coastal destinations such as Essaouira, <a href="/blog/2-day-tangier-itinerary-medina-kasbah-and-coast">Tangier</a>, and Agadir, where the ocean breeze keeps temperatures more manageable. If you travel in summer, it helps to focus on the coast or limit long midday sightseeing sessions.</p>

<h2>Winter is good for lower prices and quieter cities</h2>
<p>December to February can be a smart time to visit if you prefer fewer crowds and lower accommodation prices. Marrakech and other cities can still be enjoyable in winter, although mornings and evenings can feel cold. Desert nights are especially chilly, so proper layers are important.</p>

<h2>Best season by trip style</h2>
<ul>
  <li><strong>For city breaks:</strong> Spring and autumn are usually best.</li>
  <li><strong>For Sahara desert tours:</strong> Spring and autumn offer the most comfortable temperatures.</li>
  <li><strong>For surfing and coastal travel:</strong> Late spring, summer, and early autumn can work well.</li>
  <li><strong>For budget-conscious travel:</strong> Winter often offers better prices.</li>
</ul>

<h2>Morocco travel tips</h2>
<p>Plan a route that matches the season. In hot months, spend more time on the coast. In spring or autumn, combine cities, mountains, and the desert more easily. If you want a personalized Morocco trip plan, Wanderwise AI can help you build an itinerary based on your dates, budget, and interests.</p>
`,
  },
  {
    id: 10,
    slug: '3-day-london-itinerary-what-to-see-eat-and-do',
    title: '3 Day London Itinerary: What to See, Eat, and Do',
    author: 'Wanderwise AI',
    date: 'April 4, 2026',
    updated: 'December 28, 2026',
    imageId: 'blog-london',
    imageHint: 'london city',
    excerpt:
      'A 3 day London itinerary for first-time visitors: what to see each day, what to book, real costs, how to get around and what to do if it rains.',
    content: `
<p>Three days is enough to see London’s most famous sights without rushing, as long as you group them by area. This plan does that: royal London on day 1, the Tower and the old City on day 2, then free museums and Notting Hill on day 3. You can do the days in any order, and the order matters more than most people expect.</p>

<p><em>We checked the prices and opening times below on 28 December 2026, mostly on official websites. They change often, so follow the links before you book.</em></p>

<h2>The plan at a glance</h2>
<ul>
  <li><strong>Day 1:</strong> Big Ben, Changing the Guard, Westminster Abbey, the South Bank and Covent Garden</li>
  <li><strong>Day 2:</strong> Tower of London, Tower Bridge, Borough Market, St Paul’s Cathedral and Sky Garden</li>
  <li><strong>Day 3:</strong> South Kensington museums, Kensington Gardens, Notting Hill and Portobello Road</li>
</ul>

<h2>Which day should you do first?</h2>
<p>Some of the best things in London only happen on certain days. Check these before you fix your plan:</p>
<ul>
  <li><strong>Changing the Guard</strong> is on Monday, Wednesday and Friday at 11am in January 2027.</li>
  <li><strong>Borough Market</strong> is normally closed on Mondays.</li>
  <li><strong>Westminster Abbey and St Paul’s</strong> are open for worship only on Sundays, not for sightseeing.</li>
  <li><strong>Portobello Road Market</strong> is at its best on Saturday, the main day for antiques.</li>
</ul>
<table>
  <thead><tr><th>Your trip</th><th>Best order</th></tr></thead>
  <tbody>
    <tr><td>Thursday to Saturday</td><td>Day 2, Day 1, Day 3. Everything fits.</td></tr>
    <tr><td>Friday to Sunday</td><td>Day 1, Day 3, Day 2. You see St Paul’s from outside only.</td></tr>
    <tr><td>Monday to Wednesday</td><td>Day 1, Day 2, Day 3. Portobello Road is quieter.</td></tr>
  </tbody>
</table>

<h2>What to book before you go</h2>
<ul>
  <li><strong>Permission to travel:</strong> many visitors who don’t need a visa must get an Electronic Travel Authorisation (ETA) first. It costs £20. Apply only on <a href="https://www.gov.uk/eta" target="_blank" rel="noopener noreferrer">GOV.UK</a>, because other websites may charge more.</li>
  <li><strong>Sky Garden:</strong> it’s free, but tickets open only up to three weeks ahead. Book on the <a href="https://skygarden.london/booking" target="_blank" rel="noopener noreferrer">Sky Garden website</a>.</li>
  <li><strong>Tower of London and Westminster Abbey:</strong> book online for weekends and school holidays.</li>
  <li><strong>Natural History Museum:</strong> entry is free. A free ticket booked in advance can save you a long queue.</li>
</ul>

<h2>Day 1: Westminster, the South Bank and Covent Garden</h2>
<h3>Morning: Big Ben and Changing the Guard</h3>
<p>Start on Westminster Bridge at about 9am for the classic view of Big Ben and the Houses of Parliament. Then walk through St James’s Park to Buckingham Palace, which takes about 20 minutes. If it’s a guard day, try to be there by about 10.15am to get a good place. The ceremony is free and starts at 11am. Check the <a href="https://www.householddivision.org.uk/changing-the-guard" target="_blank" rel="noopener noreferrer">official schedule</a>, because dates can change.</p>
<h3>Afternoon: Westminster Abbey and the South Bank</h3>
<p>Have an early lunch, then visit <a href="https://www.westminster-abbey.org/visit-us/tickets" target="_blank" rel="noopener noreferrer">Westminster Abbey</a>, where kings and queens have been crowned for almost a thousand years. An adult ticket is £32. The usual last entry is 3.30pm, or earlier on Saturdays, so aim to arrive by 1.30pm and allow about two hours.</p>
<p>Afterwards, cross the river and walk along the South Bank, past the London Eye and towards Waterloo Bridge. You don’t need a ticket to enjoy this part. The river views are free.</p>
<h3>Evening: Covent Garden</h3>
<p>Cross back over Waterloo Bridge to Covent Garden for street performers, shops and dinner. Leicester Square, Soho and Chinatown are a short walk away and give you more choice. If you’d like to see a West End show, this is the best evening for it.</p>

<h2>Day 2: The Tower, Borough Market and the City</h2>
<h3>Morning: Tower of London and Tower Bridge</h3>
<p>Arrive at the <a href="https://www.hrp.org.uk/tower-of-london/visit/" target="_blank" rel="noopener noreferrer">Tower of London</a> when it opens, and see the Crown Jewels first, before the queue grows. An adult ticket is £38 and a child ticket is £19. It includes the tour led by a Yeoman Warder, one of the famous “Beefeaters”. Allow two to three hours. Opening time is 9am or 10am depending on the day, so check your date.</p>
<p>Then walk across Tower Bridge. Crossing it is free. You only pay if you want to go inside.</p>
<h3>Lunch: Borough Market</h3>
<p>Follow the south side of the river for about 25 minutes to <a href="https://boroughmarket.org.uk/visit-us/" target="_blank" rel="noopener noreferrer">Borough Market</a>, one of London’s best places for street food. It opens Tuesday to Friday from 10am to 5pm, Saturday from 9am to 5pm and Sunday from 10am to 4pm. Saturday afternoon is very crowded.</p>
<h3>Afternoon: St Paul’s Cathedral and Sky Garden</h3>
<p>Walk past Shakespeare’s Globe and Tate Modern, then cross the Millennium Bridge with St Paul’s straight ahead of you. A sightseeing ticket for <a href="https://www.stpauls.co.uk/visits" target="_blank" rel="noopener noreferrer">St Paul’s Cathedral</a> is £27 for an adult, and last entry is at 4pm. If you’d rather save the money, Tate Modern is free.</p>
<p>Finish at Sky Garden, a glass-roofed garden about 15 minutes’ walk from St Paul’s, with wide views over the city. Free visits run from 10am to 6pm on weekdays and from 11am to 9pm at weekends. In winter, choose a time close to sunset.</p>
<figure class="not-prose my-8 mx-auto max-w-sm">
  <img src="/blog/london-sky-garden-from-bank.jpg" alt="A red bus at Bank in the City of London, with the curved Sky Garden building behind" width="960" height="1200" loading="lazy" class="w-full rounded-lg" />
  <figcaption class="mt-2 text-sm text-muted-foreground">The curved building in the middle is the one with Sky Garden at the top, seen from Bank. Photo: Hamid</figcaption>
</figure>
<h3>Evening: Brick Lane and Shoreditch</h3>
<p>Take a bus or walk to Brick Lane for curry houses, bagel shops and street art. Shoreditch, next door, is good for bars and casual restaurants.</p>

<h2>Day 3: Free museums, a royal park and Notting Hill</h2>
<h3>Morning: South Kensington museums</h3>
<p>Three great museums stand next to each other here, and general entry to all of them is free. Choose one or two rather than trying to see all three:</p>
<ul>
  <li><strong><a href="https://www.nhm.ac.uk/visit.html" target="_blank" rel="noopener noreferrer">Natural History Museum</a>:</strong> best for dinosaurs and families. Open daily from 10am to 5.50pm.</li>
  <li><strong><a href="https://www.vam.ac.uk/info/plan-your-visit" target="_blank" rel="noopener noreferrer">V&amp;A</a>:</strong> best for art, fashion and design. Open daily from 10am to 5.45pm, and until 10pm on Fridays.</li>
  <li><strong>Science Museum:</strong> best for space, technology and curious children. Open daily from 10am to 6pm. Book a free ticket first.</li>
</ul>
<h3>Afternoon: Kensington Gardens and Notting Hill</h3>
<p>Walk north through Kensington Gardens, past Kensington Palace, to Notting Hill. It takes about 35 minutes without stops. Explore the colourful houses and Portobello Road, then stay in the area for dinner. The full market runs on Friday and Saturday. On a Sunday, most stalls are closed.</p>
<p><strong>Prefer something louder?</strong> Swap Notting Hill for Camden, with its food stalls, music history and canal walk.</p>

<h2>Tips from Hamid, who runs Wanderwise</h2>
<p>My favourite places in London are the River Thames, Leicester Square and Oxford Street, because there’s always so much to do.</p>
<ul>
  <li><strong>River Thames:</strong> you’ll walk beside it on day 1 and day 2.</li>
  <li><strong>Leicester Square:</strong> go on the evening of day 1. It’s a short walk from Covent Garden.</li>
  <li><strong>Oxford Street:</strong> if you like shopping, add it to day 3, after the museums.</li>
</ul>
<p><strong>The mistake I often see:</strong> visitors standing on the left side of Tube escalators. Stand on the right and leave the left side free for people who are walking.</p>
<div class="not-prose my-8 grid gap-4 sm:grid-cols-2">
<figure>
  <img src="/blog/london-thames-shard.jpg" alt="The Shard and London Bridge seen across the River Thames on a cloudy day" width="960" height="1200" loading="lazy" class="w-full rounded-lg" />
  <figcaption class="mt-2 text-sm text-muted-foreground">The Shard and London Bridge. Photo: Hamid</figcaption>
</figure>
<figure>
  <img src="/blog/london-thames-boat.jpg" alt="A blue boat passing brick riverside buildings on the River Thames" width="960" height="1200" loading="lazy" class="w-full rounded-lg" />
  <figcaption class="mt-2 text-sm text-muted-foreground">A boat on the Thames near London Bridge. Photo: Hamid</figcaption>
</figure>
</div>

<h2>How much does it cost?</h2>
<p>These are prices for one adult, without your hotel, flights or food:</p>
<table>
  <thead><tr><th>What</th><th>Price</th></tr></thead>
  <tbody>
    <tr><td>Tower of London</td><td>£38.00</td></tr>
    <tr><td>Westminster Abbey</td><td>£32.00</td></tr>
    <tr><td>St Paul’s Cathedral</td><td>£27.00</td></tr>
    <tr><td>Tube and buses for 3 days, at most</td><td>£26.70</td></tr>
    <tr><td><strong>Total</strong></td><td><strong>£123.70</strong></td></tr>
  </tbody>
</table>
<p><strong>On a tight budget?</strong> Choose one paid sight instead of three. Changing the Guard, the South Bank, Tate Modern, Sky Garden, the museums and the markets are all free to visit. If you travel only by bus, you pay at most £16.65 for the three days.</p>

<h2>Getting around London</h2>
<ul>
  <li><strong>Pay by contactless:</strong> tap your bank card or phone. Use the same one all day, and each traveller needs their own.</li>
  <li><strong>There’s a daily limit:</strong> in zones 1 and 2, where everything in this plan is, an adult pays at most £8.90 a day.</li>
  <li><strong>Tube:</strong> a journey inside zone 1 costs £3.10 at busy times and £3.00 at other times. Tap in and tap out.</li>
  <li><strong>Bus:</strong> £1.85, with unlimited changes to other buses within an hour. Tap in only.</li>
  <li><strong>From Heathrow:</strong> the Piccadilly line costs £5.90 and takes about 50 minutes. The Elizabeth line is faster but costs about £15.50.</li>
</ul>
<p>See <a href="https://tfl.gov.uk/travel-information/visiting-london/getting-around-london/best-ways-for-visitors-to-pay" target="_blank" rel="noopener noreferrer">Transport for London’s advice for visitors</a> for other ways to pay.</p>

<h2>What if it rains?</h2>
<ul>
  <li><strong>Day 1:</strong> replace the South Bank walk with the National Gallery on Trafalgar Square, which is free.</li>
  <li><strong>Day 2:</strong> spend longer inside the Tower and St Paul’s. Borough Market is mostly covered.</li>
  <li><strong>Day 3:</strong> stay in the museums and take the Tube to Notting Hill later.</li>
</ul>
<p>If one day looks dry and the others don’t, use it for day 1, which has the most time outdoors.</p>

<h2>Where to stay</h2>
<p>For a first visit, look for a hotel close to a Tube station in zone 1 or 2. The South Bank and Covent Garden let you walk to a lot. South Kensington is calm and close to the museums. King’s Cross and Paddington are useful if you arrive by train or from Heathrow.</p>

<h2>Common questions</h2>
<h3>Are three days enough for London?</h3>
<p>Yes, for the main sights. With a fourth day, take a boat to Greenwich or visit Windsor or Hampton Court Palace.</p>
<h3>What should I skip if I’m short of time?</h3>
<p>Choose either Westminster Abbey or St Paul’s, not both, and one museum instead of two.</p>
<h3>Can I change this plan?</h3>
<p>Of course. You can <a href="/itinerary-builder?destination=London">make your own London itinerary</a> with Wanderwise AI for your dates, budget and interests, then move or replace any activity.</p>
`,
  },
  {
    id: 11,
    slug: 'how-to-plan-a-trip-with-ai-smarter-travel-planning-step-by-step',
    title: 'How to Plan a Trip with AI: Smarter Travel Planning Step by Step',
    author: 'Wanderwise AI',
    date: 'April 4, 2026',
    imageId: 'blog-post-2',
    imageHint: 'ai travel planning',
    excerpt:
      'Learn how to plan a trip with AI, from choosing a destination to building a personalized itinerary, saving research time, and refining your travel plan faster.',
    content: `
<p>AI travel planning is becoming popular because it helps people organize trips faster. Instead of opening dozens of tabs and comparing scattered advice, you can use AI to structure ideas, suggest routes, and build an itinerary around your budget and interests. The best results usually happen when you use AI as a planning assistant rather than as a blind replacement for judgment.</p>

<h2>Step 1: Start with your trip basics</h2>
<p>Before using any AI travel planner, define your destination, trip length, rough budget, and travel style. Are you looking for a fast-paced city break, a food-focused trip, a beach holiday, or a family itinerary? The clearer your inputs, the more useful the output becomes.</p>

<h2>Step 2: Use AI to generate a first itinerary draft</h2>
<p>This is where AI can save the most time. A good AI itinerary builder can suggest a day-by-day structure, highlight neighborhoods, and recommend the order of activities. Instead of starting from nothing, you begin with a useful draft that you can edit.</p>

<h2>Step 3: Refine the trip with follow-up questions</h2>
<p>Once you have a draft, ask for improvements. You can request a lower budget version, add local food spots, reduce travel time between activities, or make the pace more relaxed. AI works well when you use it interactively and keep refining the plan.</p>

<h2>Step 4: Cross-check practical details</h2>
<p>AI can help organize ideas, but you should still check practical details such as opening hours, transport schedules, and booking requirements before finalizing your trip. Think of AI as the strategist and yourself as the final editor.</p>

<h2>Step 5: Turn planning into action</h2>
<p>After refining the itinerary, compare hotels, flights, and activity options. This is where a travel workflow becomes useful: generate the trip, improve it, then compare booking options in one place. That saves time and reduces decision fatigue.</p>

<h2>Why AI travel planning works</h2>
<ul>
  <li><strong>It saves research time</strong> by creating a strong starting point.</li>
  <li><strong>It personalizes recommendations</strong> based on your inputs.</li>
  <li><strong>It helps you iterate quickly</strong> instead of rebuilding plans from scratch.</li>
  <li><strong>It reduces overwhelm</strong> when planning larger or more complex trips.</li>
</ul>

<h2>Use AI as a smart assistant, not a final authority</h2>
<p>The best way to plan a trip with AI is to combine speed with judgment. Let AI build and improve the structure, then check the practical pieces and adjust based on what matters most to you. If you want to try this approach, Wanderwise AI can help you create and refine a personalized trip plan in minutes.</p>
`,
  },
  {
    id: 12,
    slug: 'best-hotels-in-paris',
    title: 'Best Hotels in Paris: Where to Stay (Luxury, Budget & Central Areas)',
    author: 'Wanderwise AI',
    date: 'April 6, 2026',
    imageId: 'blog-post-4',
    imageHint: 'paris hotel',
    excerpt:
      'Discover the best hotels in Paris, from luxury stays near the Eiffel Tower to budget-friendly options in central neighborhoods.',
    expediaUrl:
      'https://www.expedia.co.uk/shop/wanderwiseai/best-hotels-in-paris',
    content: `
<p>Paris has no shortage of places to stay, but choosing the right area and hotel can make a huge difference to your trip. Some travelers want luxury with Eiffel Tower views, others want a stylish boutique hotel near the best cafés, and many simply want a practical central base with easy transport. This guide covers some of the best hotels in Paris for different budgets and travel styles.</p>

<h2>Best area to stay in Paris for first-time visitors</h2>
<p>If it is your first time in Paris, staying in central neighborhoods such as the 1st arrondissement, Saint-Germain-des-Prés, the Latin Quarter, or near Opéra can make sightseeing easier. These areas give you better access to major attractions, restaurants, and transport connections.</p>

<h2>Luxury hotels in Paris</h2>
<p>Travelers looking for luxury often choose hotels near the Eiffel Tower, Champs-Élysées, or Place Vendôme. These hotels usually offer elegant rooms, premium service, and an atmosphere that fits the classic Paris experience. They are ideal for romantic trips, special occasions, or travelers who want comfort and location together.</p>

<h2>Boutique hotels in Paris</h2>
<p>Boutique hotels are a strong choice if you want charm and personality rather than a large chain experience. Areas like Le Marais and Saint-Germain are especially popular for boutique stays, with stylish interiors, smaller properties, and walkable surroundings full of cafés, shops, and culture.</p>

<h2>Budget-friendly hotels in Paris</h2>
<p>Budget travelers can still find good options, especially if they prioritize clean rooms, metro access, and a safe neighborhood over luxury extras. Parts of the 9th, 10th, 11th, and 12th arrondissements can offer better value while still keeping you connected to central Paris.</p>

<h2>Hotels in Paris for couples</h2>
<p>For couples, location and atmosphere matter most. Hotels with balcony views, classic Parisian décor, or easy evening access to the Seine, Montmartre, or Saint-Germain can make the trip feel far more memorable. Romantic stays often cost more, but choosing the right neighborhood can deliver the same feeling even at a lower price point.</p>

<h2>Paris hotel booking tips</h2>
<ul>
  <li><strong>Book early:</strong> Paris prices rise quickly in peak seasons.</li>
  <li><strong>Check metro access:</strong> A well-connected hotel saves time every day.</li>
  <li><strong>Choose area first:</strong> Neighborhood matters as much as the hotel itself.</li>
  <li><strong>Compare total value:</strong> Breakfast, cancellation policy, and room size can matter more than headline price.</li>
</ul>

<h2>Book Paris hotels</h2>
<p>If you want to compare current hotel options in Paris, you can use our Expedia hotel collection to browse stays by area and style.</p>
`,
  },
];

type Props = {
  params: { slug: string };
};

function stripHtml(html: string) {
  return html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

/** Guides that end with booking links. The country keeps each search exact. */
const GUIDE_CITIES: Record<string, string> = {
  '2-day-tangier-itinerary-medina-kasbah-and-coast': 'Tangier, Morocco',
  'paris-france-the-ultimate-cultural-getaway': 'Paris, France',
  'a-journey-through-time-in-rome-italy': 'Rome, Italy',
  'kyoto-japan-a-serene-escape-into-tradition': 'Kyoto, Japan',
  'lisbon-portugal-the-vibrant-coastal-capital': 'Lisbon, Portugal',
  'cairo-egypt-gateway-to-ancient-wonders': 'Cairo, Egypt',
  '3-day-london-itinerary-what-to-see-eat-and-do': 'London, United Kingdom',
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    return {
      title: 'Post Not Found',
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const postImage = PlaceHolderImages.find((img) => img.id === post.imageId);

  return pageMetadata({
    title: post.title,
    description: post.excerpt || stripHtml(post.content).slice(0, 155),
    path: `/blog/${post.slug}`,
    image: postImage && { url: postImage.imageUrl, alt: post.title },
    article: { publishedTime: new Date(post.date).toISOString() },
  });
}

export default function BlogPostPage({ params }: Props) {
  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  const postImage = PlaceHolderImages.find((img) => img.id === post.imageId);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    author: {
      '@type': 'Organization',
      name: post.author,
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Wanderwise AI',
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/icon.png`,
      },
    },
    datePublished: new Date(post.date).toISOString(),
    dateModified: new Date(post.updated ?? post.date).toISOString(),
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
    image: postImage ? [new URL(postImage.imageUrl, SITE_URL).href] : [],
  };

  return (
    <div className="container mx-auto max-w-3xl py-12">
      <Button asChild variant="link" className="mb-4 pl-0">
        <Link href="/blog">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Blog
        </Link>
      </Button>

      <article>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
        />

        {postImage && (
          <Image
            src={postImage.imageUrl}
            alt={post.title}
            data-ai-hint={post.imageHint}
            width={800}
            height={450}
            className="mb-8 rounded-lg object-cover"
            priority
          />
        )}

        <header className="mb-8">
          <h1 className="font-headline mb-4 text-4xl font-bold tracking-tight">
            {post.title}
          </h1>

          <div className="flex items-center gap-4 text-muted-foreground">
            <div>
              <p className="font-semibold text-foreground">{post.author}</p>
              <p className="text-sm">
                {post.updated ? `Updated ${post.updated}` : post.date}
              </p>
            </div>
          </div>

          <p className="mt-6 text-lg text-muted-foreground">{post.excerpt}</p>
        </header>

        <div
          className="prose dark:prose-invert max-w-none"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {post.slug === 'best-hotels-in-paris' && (
          <div className="mt-8 rounded-2xl border p-6">
            <h2 className="text-2xl font-semibold">Compare Hotels in Paris</h2>
            <p className="mt-3 text-muted-foreground">
              Browse our Expedia Paris hotel collection to compare luxury,
              budget, and centrally located stays.
            </p>

            <div className="mt-5">
              <a
                href="https://www.expedia.co.uk/shop/wanderwiseai/best-hotels-in-paris"
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="inline-flex items-center rounded-full bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
              >
                View Paris Hotels on Expedia
              </a>
              <CommissionNote partner="Expedia" className="mt-2" />
            </div>
          </div>
        )}

        {GUIDE_CITIES[post.slug] && (
          <div className="mt-8 rounded-2xl border p-6">
            <h2 className="text-2xl font-semibold">
              Find a hotel in {GUIDE_CITIES[post.slug].split(',')[0]}
            </h2>
            <p className="mt-3 text-muted-foreground">
              Compare prices and check what is free on your dates.
            </p>
            <HotelsLink
              destination={GUIDE_CITIES[post.slug]}
              className="mt-5"
            />

            <h2 className="mt-8 border-t pt-8 text-2xl font-semibold">
              Book tours and tickets
            </h2>
            <p className="mt-3 text-muted-foreground">
              Compare guided tours and entry tickets before you go.
            </p>
            <ToursLink
              destination={GUIDE_CITIES[post.slug]}
              className="mt-5"
            />
          </div>
        )}

        <div className="mt-12 rounded-2xl border p-6">
          <h2 className="text-2xl font-semibold">Plan Your Own Trip with AI</h2>
          <p className="mt-3 text-muted-foreground">
            Use Wanderwise AI to create a personalized itinerary, explore
            travel ideas, and organize your trip faster.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/itinerary-builder"
              className="inline-flex items-center rounded-full bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
            >
              Open Itinerary Builder
            </Link>
            <Link
              href="/ai-chat"
              className="inline-flex items-center rounded-full border px-5 py-2.5 text-sm font-semibold transition hover:border-sky-500 hover:text-sky-500"
            >
              Ask the AI Travel Assistant
            </Link>
          </div>
        </div>

        <nav className="mt-10 border-t pt-6">
          <div className="flex flex-wrap gap-4 text-sm">
            <Link href="/blog" className="font-medium hover:underline">
              More travel guides
            </Link>
            <Link href="/pricing" className="font-medium hover:underline">
              View pricing
            </Link>
            <Link href="/" className="font-medium hover:underline">
              Back to homepage
            </Link>
          </div>
        </nav>
      </article>
    </div>
  );
}
