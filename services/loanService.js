const LoanService = {

    getLoans: () => {
        return $.ajax({
            url: API_URL + 'loans',
            method: 'GET'
        });
    }

};