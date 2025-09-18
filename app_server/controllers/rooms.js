var fs = require('fs');
var room = JSON.parse(fs.readFileSync('./data/room.json', 'utf8'));

/*GET rooms view*/
const rooms = (req, res) => {
    res.render('rooms', {title: 'Rooms', room});
};

module.exports = {
    rooms
};