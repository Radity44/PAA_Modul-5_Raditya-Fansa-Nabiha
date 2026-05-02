const FineService = {

    getFines: () => {
        return $.ajax({
            url: API_URL + 'fines',
            method: 'GET'
        });
    }

};