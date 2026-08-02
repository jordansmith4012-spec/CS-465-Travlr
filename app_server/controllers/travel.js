const tripsEndpoint = 'http://localhost:3000/api/trips';

const travel = async (req, res) => {

    try {

        const response = await fetch(tripsEndpoint);

        const json = await response.json();

        if (!Array.isArray(json)) {
            return res.status(500).send('API lookup error');
        }

        if (json.length === 0) {
            return res.status(404).send('No trips found');
        }

        res.render('travel', {
            title: 'Travlr Getaways',
            trips: json
        });

    } catch (err) {

        res.status(500).send(err.message);

    }

};

module.exports = {
    travel
};