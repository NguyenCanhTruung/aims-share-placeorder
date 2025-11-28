package com.example.aims.config;

import com.example.aims.entity.*;
import com.example.aims.repository.MediaRepository;
import com.example.aims.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final MediaRepository mediaRepository;
    private final UserRepository userRepository;

    @Override
    public void run(String... args) throws Exception {
        
        // Seed Users
        if (userRepository.count() == 0) {
            System.out.println("Seeding users...");
            
            // Admin user
            User admin = new User();
            admin.setUsername("admin");
            admin.setPassword("123");
            admin.setRole("ADMIN");
            userRepository.save(admin);
            
            // Customer user
            User customer = new User();
            customer.setUsername("user");
            customer.setPassword("123");
            customer.setRole("CUSTOMER");
            userRepository.save(customer);
            
            System.out.println("✅ Users seeded: admin (ADMIN), user (CUSTOMER)");
        }
        
        // Check if database is already seeded
        if (mediaRepository.count() > 0) {
            System.out.println("Database already seeded. Skipping media seeding...");
            return;
        }

        System.out.println("Seeding database with sample media...");

        // ==================== BOOKS ====================
        
        // Book 1: Clean Code
        Book book1 = new Book();
        book1.setTitle("Clean Code");
        book1.setCategory("Technology");
        book1.setPrice(350000.0);
        book1.setQuantity(25);
        book1.setWeight(0.5);
        book1.setImageUrl("https://m.media-amazon.com/images/I/51E2055ZGUL._SY445_SX342_.jpg");
        book1.setAuthor("Robert C. Martin");
        book1.setPublisher("Prentice Hall");
        book1.setNumOfPages(464);
        book1.setLanguage("English");
        mediaRepository.save(book1);

        // Book 2: The Pragmatic Programmer
        Book book2 = new Book();
        book2.setTitle("The Pragmatic Programmer");
        book2.setCategory("Technology");
        book2.setPrice(420000.0);
        book2.setQuantity(18);
        book2.setWeight(0.6);
        book2.setImageUrl("https://m.media-amazon.com/images/I/51W1sBPO7tL._SY445_SX342_.jpg");
        book2.setAuthor("Andrew Hunt");
        book2.setPublisher("Addison-Wesley");
        book2.setNumOfPages(352);
        book2.setLanguage("English");
        mediaRepository.save(book2);

        // Book 3: Sapiens
        Book book3 = new Book();
        book3.setTitle("Sapiens: A Brief History of Humankind");
        book3.setCategory("History");
        book3.setPrice(280000.0);
        book3.setQuantity(40);
        book3.setWeight(0.7);
        book3.setImageUrl("https://m.media-amazon.com/images/I/71Qf29EXH7L._SY466_.jpg");
        book3.setAuthor("Yuval Noah Harari");
        book3.setPublisher("Harper");
        book3.setNumOfPages(443);
        book3.setLanguage("English");
        mediaRepository.save(book3);

        // Book 4: Atomic Habits
        Book book4 = new Book();
        book4.setTitle("Atomic Habits");
        book4.setCategory("Self-Help");
        book4.setPrice(320000.0);
        book4.setQuantity(35);
        book4.setWeight(0.4);
        book4.setImageUrl("https://m.media-amazon.com/images/I/81YkqyaFVEL._SY466_.jpg");
        book4.setAuthor("James Clear");
        book4.setPublisher("Avery");
        book4.setNumOfPages(320);
        book4.setLanguage("English");
        mediaRepository.save(book4);

        // Book 5: 1984
        Book book5 = new Book();
        book5.setTitle("1984");
        book5.setCategory("Fiction");
        book5.setPrice(180000.0);
        book5.setQuantity(50);
        book5.setWeight(0.3);
        book5.setImageUrl("https://m.media-amazon.com/images/I/71kxa1-0mfL._SY466_.jpg");
        book5.setAuthor("George Orwell");
        book5.setPublisher("Signet Classic");
        book5.setNumOfPages(328);
        book5.setLanguage("English");
        mediaRepository.save(book5);

        // Book 6: The Great Gatsby
        Book book6 = new Book();
        book6.setTitle("The Great Gatsby");
        book6.setCategory("Fiction");
        book6.setPrice(150000.0);
        book6.setQuantity(60);
        book6.setWeight(0.25);
        book6.setImageUrl("https://m.media-amazon.com/images/I/71FTb9X6wsL._SY466_.jpg");
        book6.setAuthor("F. Scott Fitzgerald");
        book6.setPublisher("Scribner");
        book6.setNumOfPages(180);
        book6.setLanguage("English");
        mediaRepository.save(book6);

        // ==================== CDs ====================

        // CD 1: Thriller
        CD cd1 = new CD();
        cd1.setTitle("Thriller");
        cd1.setCategory("Music");
        cd1.setPrice(250000.0);
        cd1.setQuantity(30);
        cd1.setWeight(0.1);
        cd1.setImageUrl("https://upload.wikimedia.org/wikipedia/en/5/55/Michael_Jackson_-_Thriller.png");
        cd1.setArtist("Michael Jackson");
        cd1.setRecordLabel("Epic Records");
        cd1.setMusicType("Pop");
        mediaRepository.save(cd1);

        // CD 2: Back in Black
        CD cd2 = new CD();
        cd2.setTitle("Back in Black");
        cd2.setCategory("Music");
        cd2.setPrice(220000.0);
        cd2.setQuantity(25);
        cd2.setWeight(0.1);
        cd2.setImageUrl("https://upload.wikimedia.org/wikipedia/commons/9/92/ACDC_Back_in_Black.png");
        cd2.setArtist("AC/DC");
        cd2.setRecordLabel("Atlantic Records");
        cd2.setMusicType("Rock");
        mediaRepository.save(cd2);

        // CD 3: The Dark Side of the Moon
        CD cd3 = new CD();
        cd3.setTitle("The Dark Side of the Moon");
        cd3.setCategory("Music");
        cd3.setPrice(280000.0);
        cd3.setQuantity(20);
        cd3.setWeight(0.12);
        cd3.setImageUrl("https://upload.wikimedia.org/wikipedia/en/3/3b/Dark_Side_of_the_Moon.png");
        cd3.setArtist("Pink Floyd");
        cd3.setRecordLabel("Harvest Records");
        cd3.setMusicType("Progressive Rock");
        mediaRepository.save(cd3);

        // CD 4: Abbey Road
        CD cd4 = new CD();
        cd4.setTitle("Abbey Road");
        cd4.setCategory("Music");
        cd4.setPrice(240000.0);
        cd4.setQuantity(28);
        cd4.setWeight(0.1);
        cd4.setImageUrl("https://upload.wikimedia.org/wikipedia/en/4/42/Beatles_-_Abbey_Road.jpg");
        cd4.setArtist("The Beatles");
        cd4.setRecordLabel("Apple Records");
        cd4.setMusicType("Rock");
        mediaRepository.save(cd4);

        // CD 5: 21
        CD cd5 = new CD();
        cd5.setTitle("21");
        cd5.setCategory("Music");
        cd5.setPrice(200000.0);
        cd5.setQuantity(35);
        cd5.setWeight(0.1);
        cd5.setImageUrl("https://upload.wikimedia.org/wikipedia/en/1/1b/Adele_-_21.png");
        cd5.setArtist("Adele");
        cd5.setRecordLabel("XL Recordings");
        cd5.setMusicType("Pop/Soul");
        mediaRepository.save(cd5);

        // ==================== DVDs ====================

        // DVD 1: Inception
        DVD dvd1 = new DVD();
        dvd1.setTitle("Inception");
        dvd1.setCategory("Movies");
        dvd1.setPrice(180000.0);
        dvd1.setQuantity(45);
        dvd1.setWeight(0.15);
        dvd1.setImageUrl("https://m.media-amazon.com/images/I/81p+xe8cbnL._SY466_.jpg");
        dvd1.setDirector("Christopher Nolan");
        dvd1.setRuntime(148);
        dvd1.setStudio("Warner Bros");
        mediaRepository.save(dvd1);

        // DVD 2: The Shawshank Redemption
        DVD dvd2 = new DVD();
        dvd2.setTitle("The Shawshank Redemption");
        dvd2.setCategory("Movies");
        dvd2.setPrice(160000.0);
        dvd2.setQuantity(50);
        dvd2.setWeight(0.15);
        dvd2.setImageUrl("https://m.media-amazon.com/images/I/51NiGlapXlL._SY445_.jpg");
        dvd2.setDirector("Frank Darabont");
        dvd2.setRuntime(142);
        dvd2.setStudio("Columbia Pictures");
        mediaRepository.save(dvd2);

        // DVD 3: The Matrix
        DVD dvd3 = new DVD();
        dvd3.setTitle("The Matrix");
        dvd3.setCategory("Movies");
        dvd3.setPrice(170000.0);
        dvd3.setQuantity(40);
        dvd3.setWeight(0.15);
        dvd3.setImageUrl("https://m.media-amazon.com/images/I/51EG732BV3L._SY445_.jpg");
        dvd3.setDirector("The Wachowskis");
        dvd3.setRuntime(136);
        dvd3.setStudio("Warner Bros");
        mediaRepository.save(dvd3);

        // DVD 4: Interstellar
        DVD dvd4 = new DVD();
        dvd4.setTitle("Interstellar");
        dvd4.setCategory("Movies");
        dvd4.setPrice(190000.0);
        dvd4.setQuantity(35);
        dvd4.setWeight(0.15);
        dvd4.setImageUrl("https://m.media-amazon.com/images/I/91obuWzA3XL._SY466_.jpg");
        dvd4.setDirector("Christopher Nolan");
        dvd4.setRuntime(169);
        dvd4.setStudio("Paramount Pictures");
        mediaRepository.save(dvd4);

        // DVD 5: The Dark Knight
        DVD dvd5 = new DVD();
        dvd5.setTitle("The Dark Knight");
        dvd5.setCategory("Movies");
        dvd5.setPrice(175000.0);
        dvd5.setQuantity(42);
        dvd5.setWeight(0.15);
        dvd5.setImageUrl("https://m.media-amazon.com/images/I/91KkWf50SoL._SY466_.jpg");
        dvd5.setDirector("Christopher Nolan");
        dvd5.setRuntime(152);
        dvd5.setStudio("Warner Bros");
        mediaRepository.save(dvd5);

        // DVD 6: Parasite
        DVD dvd6 = new DVD();
        dvd6.setTitle("Parasite");
        dvd6.setCategory("Movies");
        dvd6.setPrice(200000.0);
        dvd6.setQuantity(30);
        dvd6.setWeight(0.15);
        dvd6.setImageUrl("https://m.media-amazon.com/images/I/91sustv5Z6L._SY466_.jpg");
        dvd6.setDirector("Bong Joon-ho");
        dvd6.setRuntime(132);
        dvd6.setStudio("CJ Entertainment");
        mediaRepository.save(dvd6);

        System.out.println("✅ Seeding completed! Added 17 media items:");
        System.out.println("   📚 Books: 6 | 💿 CDs: 5 | 📀 DVDs: 6");
    }
}
