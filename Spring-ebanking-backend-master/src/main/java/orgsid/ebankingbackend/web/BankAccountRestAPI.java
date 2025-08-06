package orgsid.ebankingbackend.web;

import org.springframework.web.bind.annotation.*;
import orgsid.ebankingbackend.dtos.*;
import orgsid.ebankingbackend.exceptions.BalanceNotSufficientException;
import orgsid.ebankingbackend.exceptions.BankAccountNotFoundException;
import orgsid.ebankingbackend.exceptions.CustomerNotFoundException;
import orgsid.ebankingbackend.services.BankAccountService;

import java.util.List;

@RestController
@CrossOrigin("*")
public class BankAccountRestAPI {
    private BankAccountService bankAccountService;

    public BankAccountRestAPI(BankAccountService bankAccountService) {
        this.bankAccountService = bankAccountService;
    }

    @GetMapping("/accounts/{accountId}")
    public BankAccountDTO getBankAccount(@PathVariable String accountId) throws BankAccountNotFoundException {
        return bankAccountService.getBankAccount(accountId);
    }

    @GetMapping("/accounts")
    public List<BankAccountDTO> listAccounts(){
        return bankAccountService.bankAccountList();
    }

    @GetMapping("/accounts/customer/{customerId}")
    public List<BankAccountDTO> getCustomerAccounts(@PathVariable Long customerId) throws CustomerNotFoundException {
        // This would need to be implemented in the service
        return bankAccountService.bankAccountList(); // For now, return all accounts
    }

    @PostMapping("/accounts/current")
    public CurrentBankAccountDTO createCurrentAccount(@RequestBody CreateCurrentAccountRequest request) throws CustomerNotFoundException {
        return bankAccountService.saveCurrentBankAccount(
            request.getInitialBalance(), 
            request.getOverDraft(), 
            request.getCustomerId()
        );
    }

    @PostMapping("/accounts/saving")
    public SavingBankAccountDTO createSavingAccount(@RequestBody CreateSavingAccountRequest request) throws CustomerNotFoundException {
        return bankAccountService.saveSavingBankAccount(
            request.getInitialBalance(), 
            request.getInterestRate(), 
            request.getCustomerId()
        );
    }

    @GetMapping("/accounts/{accountsId}/pageOperations")
    public AccountHistoryDTO getAccountHistory(@PathVariable String accountsId,
                                               @RequestParam(name = "page",defaultValue = "0") int page,
                                               @RequestParam(name = "size",defaultValue = "5")int size) throws BankAccountNotFoundException {
        return bankAccountService.getAccountHistory(accountsId,page,size);
    }

    @GetMapping("/accounts/{accountId}/operations")
    public List<AccountOperationDTO> getAccountOperations(@PathVariable String accountId) throws BankAccountNotFoundException {
        return bankAccountService.accountHistory(accountId);
    }

    @PostMapping("/accounts/debit")
    public DebitDTO debit(@RequestBody DebitDTO debitDTO) throws BankAccountNotFoundException, BalanceNotSufficientException {
        this.bankAccountService.debit(debitDTO.getAccountId(),debitDTO.getAmount(),debitDTO.getDescription());
        return debitDTO;
    }

    @PostMapping("/accounts/credit")
    public CreditDTO credit(@RequestBody CreditDTO creditDTO) throws BankAccountNotFoundException{
        this.bankAccountService.credit(creditDTO.getAccountId(),creditDTO.getAmount(),creditDTO.getDescription());
        return creditDTO;
    }

    @PostMapping("/accounts/transfer")
    public void transfer(@RequestBody TransferRequestDTO transferRequestDTO) throws BankAccountNotFoundException, BalanceNotSufficientException {
        this.bankAccountService.transfer
                (transferRequestDTO.getAccountSource(),
                transferRequestDTO.getAccountDestination(),
                transferRequestDTO.getAmount());
    }
}

// Request DTOs for account creation
class CreateCurrentAccountRequest {
    private double initialBalance;
    private double overDraft;
    private Long customerId;

    // Getters and Setters
    public double getInitialBalance() { return initialBalance; }
    public void setInitialBalance(double initialBalance) { this.initialBalance = initialBalance; }
    public double getOverDraft() { return overDraft; }
    public void setOverDraft(double overDraft) { this.overDraft = overDraft; }
    public Long getCustomerId() { return customerId; }
    public void setCustomerId(Long customerId) { this.customerId = customerId; }
}

class CreateSavingAccountRequest {
    private double initialBalance;
    private double interestRate;
    private Long customerId;

    // Getters and Setters
    public double getInitialBalance() { return initialBalance; }
    public void setInitialBalance(double initialBalance) { this.initialBalance = initialBalance; }
    public double getInterestRate() { return interestRate; }
    public void setInterestRate(double interestRate) { this.interestRate = interestRate; }
    public Long getCustomerId() { return customerId; }
    public void setCustomerId(Long customerId) { this.customerId = customerId; }
}
