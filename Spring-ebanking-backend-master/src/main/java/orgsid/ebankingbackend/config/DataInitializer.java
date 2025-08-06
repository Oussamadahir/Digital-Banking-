package orgsid.ebankingbackend.config;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import orgsid.ebankingbackend.entities.*;
import orgsid.ebankingbackend.enums.AccountStatus;
import orgsid.ebankingbackend.repositories.*;

import java.util.Date;
import java.util.UUID;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private CustomerRepository customerRepository;
    
    @Autowired
    private BankAccountRepository bankAccountRepository;
    
    @Autowired
    private AccountOperationRepository accountOperationRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // Initialize users if they don't exist
        if (userRepository.count() == 0) {
            User admin = new User();
            admin.setUsername("admin");
            admin.setPassword(passwordEncoder.encode("admin"));
            admin.setEmail("admin@bank.com");
            admin.setRole("ADMIN");
            userRepository.save(admin);

            User user = new User();
            user.setUsername("user");
            user.setPassword(passwordEncoder.encode("user"));
            user.setEmail("user@bank.com");
            user.setRole("USER");
            userRepository.save(user);
        }

        // Initialize customers if they don't exist
        if (customerRepository.count() == 0) {
            Customer customer1 = new Customer();
            customer1.setName("Oussama Dahir");
            customer1.setEmail("oussama@gmail.com");
            customerRepository.save(customer1);

            Customer customer2 = new Customer();
            customer2.setName("Ahmed Dahir");
            customer2.setEmail("ahmed@gmail.com");
            customerRepository.save(customer2);

            Customer customer3 = new Customer();
            customer3.setName("Youssef Walid");
            customer3.setEmail("youssef@gmail.com");
            customerRepository.save(customer3);
        }

        // Initialize bank accounts if they don't exist
        if (bankAccountRepository.count() == 0) {
            Customer customer1 = customerRepository.findById(1L).orElse(null);
            Customer customer2 = customerRepository.findById(2L).orElse(null);
            Customer customer3 = customerRepository.findById(3L).orElse(null);

            if (customer1 != null) {
                SavingAccount savingAccount1 = new SavingAccount();
                savingAccount1.setId(UUID.randomUUID().toString());
                savingAccount1.setBalance(762556.4050730254);
                savingAccount1.setCustomer(customer1);
                savingAccount1.setCreatedAt(new Date());
                savingAccount1.setStatus(AccountStatus.CREATED);
                savingAccount1.setInterestRate(5.5);
                bankAccountRepository.save(savingAccount1);

                CurrentAccount currentAccount1 = new CurrentAccount();
                currentAccount1.setId(UUID.randomUUID().toString());
                currentAccount1.setBalance(698406.2123443189);
                currentAccount1.setCustomer(customer1);
                currentAccount1.setCreatedAt(new Date());
                currentAccount1.setStatus(AccountStatus.CREATED);
                currentAccount1.setOverDraft(9000.0);
                bankAccountRepository.save(currentAccount1);
            }

            if (customer2 != null) {
                SavingAccount savingAccount2 = new SavingAccount();
                savingAccount2.setId(UUID.randomUUID().toString());
                savingAccount2.setBalance(685806.7708327944);
                savingAccount2.setCustomer(customer2);
                savingAccount2.setCreatedAt(new Date());
                savingAccount2.setStatus(AccountStatus.CREATED);
                savingAccount2.setInterestRate(5.5);
                bankAccountRepository.save(savingAccount2);

                CurrentAccount currentAccount2 = new CurrentAccount();
                currentAccount2.setId(UUID.randomUUID().toString());
                currentAccount2.setBalance(740975.7433345219);
                currentAccount2.setCustomer(customer2);
                currentAccount2.setCreatedAt(new Date());
                currentAccount2.setStatus(AccountStatus.CREATED);
                currentAccount2.setOverDraft(9000.0);
                bankAccountRepository.save(currentAccount2);
            }

            if (customer3 != null) {
                SavingAccount savingAccount3 = new SavingAccount();
                savingAccount3.setId(UUID.randomUUID().toString());
                savingAccount3.setBalance(897969.0851749034);
                savingAccount3.setCustomer(customer3);
                savingAccount3.setCreatedAt(new Date());
                savingAccount3.setStatus(AccountStatus.CREATED);
                savingAccount3.setInterestRate(5.5);
                bankAccountRepository.save(savingAccount3);

                CurrentAccount currentAccount3 = new CurrentAccount();
                currentAccount3.setId(UUID.randomUUID().toString());
                currentAccount3.setBalance(679023.8296914384);
                currentAccount3.setCustomer(customer3);
                currentAccount3.setCreatedAt(new Date());
                currentAccount3.setStatus(AccountStatus.CREATED);
                currentAccount3.setOverDraft(9000.0);
                bankAccountRepository.save(currentAccount3);
            }
        }
    }
} 