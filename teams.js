/* Immaculate Grid data. Teams go down the side, accomplishments across the top.
   Each team lists its Wikipedia "players" categories (old names and cities too, so a Montreal Expo counts for the Nationals);
   each accomplishment lists the Wikipedia categories that prove it. hard: rare awards, one per grid at most. */
window.GRID_TEAMS = {
  mlb: { name: 'Baseball', emoji: '⚾', word: 'baseball', teams: [
    ['Diamondbacks', 'Arizona Diamondbacks'], ['Braves', 'Atlanta Braves', 'Milwaukee Braves', 'Boston Braves'], ['Orioles', 'Baltimore Orioles', 'St. Louis Browns'],
    ['Red Sox', 'Boston Red Sox'], ['Cubs', 'Chicago Cubs'], ['White Sox', 'Chicago White Sox'], ['Reds', 'Cincinnati Reds'],
    ['Guardians', 'Cleveland Guardians', 'Cleveland Indians'], ['Rockies', 'Colorado Rockies'], ['Tigers', 'Detroit Tigers'], ['Astros', 'Houston Astros'],
    ['Royals', 'Kansas City Royals'], ['Angels', 'Los Angeles Angels', 'Anaheim Angels', 'California Angels'], ['Dodgers', 'Los Angeles Dodgers', 'Brooklyn Dodgers'],
    ['Marlins', 'Miami Marlins', 'Florida Marlins'], ['Brewers', 'Milwaukee Brewers', 'Seattle Pilots'], ['Twins', 'Minnesota Twins', 'Washington Senators (1901–1960)'],
    ['Mets', 'New York Mets'], ['Yankees', 'New York Yankees'], ['Athletics', 'Oakland Athletics', 'Kansas City Athletics', 'Philadelphia Athletics', 'Athletics (baseball)'],
    ['Phillies', 'Philadelphia Phillies'], ['Pirates', 'Pittsburgh Pirates'], ['Padres', 'San Diego Padres'], ['Giants', 'San Francisco Giants', 'New York Giants (baseball)'],
    ['Mariners', 'Seattle Mariners'], ['Cardinals', 'St. Louis Cardinals'], ['Rays', 'Tampa Bay Rays', 'Tampa Bay Devil Rays'], ['Rangers', 'Texas Rangers', 'Washington Senators (1961–1971)'],
    ['Blue Jays', 'Toronto Blue Jays'], ['Nationals', 'Washington Nationals', 'Montreal Expos']] },
  nba: { name: 'Basketball', emoji: '🏀', word: 'basketball', teams: [
    ['Hawks', 'Atlanta Hawks', 'St. Louis Hawks'], ['Celtics', 'Boston Celtics'], ['Nets', 'Brooklyn Nets', 'New Jersey Nets'], ['Hornets', 'Charlotte Hornets', 'Charlotte Bobcats'],
    ['Bulls', 'Chicago Bulls'], ['Cavaliers', 'Cleveland Cavaliers'], ['Mavericks', 'Dallas Mavericks'], ['Nuggets', 'Denver Nuggets'], ['Pistons', 'Detroit Pistons'],
    ['Warriors', 'Golden State Warriors', 'San Francisco Warriors', 'Philadelphia Warriors'], ['Rockets', 'Houston Rockets', 'San Diego Rockets'], ['Pacers', 'Indiana Pacers'],
    ['Clippers', 'Los Angeles Clippers', 'San Diego Clippers', 'Buffalo Braves'], ['Lakers', 'Los Angeles Lakers', 'Minneapolis Lakers'], ['Grizzlies', 'Memphis Grizzlies', 'Vancouver Grizzlies'],
    ['Heat', 'Miami Heat'], ['Bucks', 'Milwaukee Bucks'], ['Timberwolves', 'Minnesota Timberwolves'], ['Pelicans', 'New Orleans Pelicans', 'New Orleans Hornets'],
    ['Knicks', 'New York Knicks'], ['Thunder', 'Oklahoma City Thunder', 'Seattle SuperSonics'], ['Magic', 'Orlando Magic'], ['76ers', 'Philadelphia 76ers', 'Syracuse Nationals'],
    ['Suns', 'Phoenix Suns'], ['Trail Blazers', 'Portland Trail Blazers'], ['Kings', 'Sacramento Kings', 'Kansas City Kings'], ['Spurs', 'San Antonio Spurs'],
    ['Raptors', 'Toronto Raptors'], ['Jazz', 'Utah Jazz', 'New Orleans Jazz'], ['Wizards', 'Washington Wizards', 'Washington Bullets']] },
  nfl: { name: 'Football', emoji: '🏈', word: 'American football', teams: [
    ['Cardinals', 'Arizona Cardinals', 'Phoenix Cardinals', 'St. Louis Cardinals (football)'], ['Falcons', 'Atlanta Falcons'], ['Ravens', 'Baltimore Ravens'], ['Bills', 'Buffalo Bills'],
    ['Panthers', 'Carolina Panthers'], ['Bears', 'Chicago Bears'], ['Bengals', 'Cincinnati Bengals'], ['Browns', 'Cleveland Browns'], ['Cowboys', 'Dallas Cowboys'],
    ['Broncos', 'Denver Broncos'], ['Lions', 'Detroit Lions'], ['Packers', 'Green Bay Packers'], ['Texans', 'Houston Texans'], ['Colts', 'Indianapolis Colts', 'Baltimore Colts'],
    ['Jaguars', 'Jacksonville Jaguars'], ['Chiefs', 'Kansas City Chiefs'], ['Raiders', 'Las Vegas Raiders', 'Oakland Raiders', 'Los Angeles Raiders'],
    ['Chargers', 'Los Angeles Chargers', 'San Diego Chargers'], ['Rams', 'Los Angeles Rams', 'St. Louis Rams'], ['Dolphins', 'Miami Dolphins'], ['Vikings', 'Minnesota Vikings'],
    ['Patriots', 'New England Patriots', 'Boston Patriots'], ['Saints', 'New Orleans Saints'], ['Giants', 'New York Giants'], ['Jets', 'New York Jets'],
    ['Eagles', 'Philadelphia Eagles'], ['Steelers', 'Pittsburgh Steelers'], ['49ers', 'San Francisco 49ers'], ['Seahawks', 'Seattle Seahawks'],
    ['Buccaneers', 'Tampa Bay Buccaneers'], ['Titans', 'Tennessee Titans', 'Houston Oilers', 'Tennessee Oilers'], ['Commanders', 'Washington Commanders', 'Washington Redskins', 'Washington Football Team']] },
  cfb: { name: 'College Football', emoji: '🎓', word: 'American football', college: true, teams: [
    ['Arkansas', 'Arkansas Razorbacks football players'], ['Alabama', 'Alabama Crimson Tide football players'], ['LSU', 'LSU Tigers football players'], ['Texas', 'Texas Longhorns football players'],
    ['Ohio State', 'Ohio State Buckeyes football players'], ['Georgia', 'Georgia Bulldogs football players'], ['Michigan', 'Michigan Wolverines football players'], ['USC', 'USC Trojans football players'],
    ['Oklahoma', 'Oklahoma Sooners football players'], ['Florida', 'Florida Gators football players'], ['Notre Dame', 'Notre Dame Fighting Irish football players'], ['Clemson', 'Clemson Tigers football players'],
    ['Auburn', 'Auburn Tigers football players'], ['Tennessee', 'Tennessee Volunteers football players'], ['Miami', 'Miami Hurricanes football players'], ['Texas A&M', 'Texas A&M Aggies football players'],
    ['Penn State', 'Penn State Nittany Lions football players'], ['Nebraska', 'Nebraska Cornhuskers football players'], ['Oregon', 'Oregon Ducks football players'], ['Florida State', 'Florida State Seminoles football players'],
    ['Ole Miss', 'Ole Miss Rebels football players'], ['Missouri', 'Missouri Tigers football players'], ['Wisconsin', 'Wisconsin Badgers football players'], ['Iowa', 'Iowa Hawkeyes football players']] }
};
/* accomplishments: [label, hard?, ...Wikipedia categories] */
window.GRID_AWARDS = {
  mlb: [['All-Star', 0, 'American League All-Stars', 'National League All-Stars'], ['Gold Glove', 0, 'Gold Glove Award winners'], ['Silver Slugger', 0, 'Silver Slugger Award winners'],
    ['Hall of Famer', 0, 'National Baseball Hall of Fame inductees'], ['Rookie of the Year', 1, 'Major League Baseball Rookie of the Year Award winners'], ['Retired number', 1, 'Major League Baseball players with retired numbers'],
    ['MVP', 1, 'American League Most Valuable Player Award winners', 'National League Most Valuable Player Award winners'], ['Cy Young winner', 1, 'Cy Young Award winners'],
    ['World Series MVP', 1, 'World Series Most Valuable Player Award winners'], ['All-Star Game MVP', 1, 'Major League Baseball All-Star Game MVPs']],
  nba: [['All-Star', 0, 'NBA All-Stars'], ['Hall of Famer', 0, 'Naismith Memorial Basketball Hall of Fame inductees'], ['Played at Kentucky', 0, "Kentucky Wildcats men's basketball players"],
    ['Played at Duke', 0, "Duke Blue Devils men's basketball players"], ['Played at North Carolina', 0, "North Carolina Tar Heels men's basketball players"],
    ['Olympic gold (USA)', 1, 'Olympic gold medalists for the United States in basketball'], ['No. 1 overall pick', 1, 'First overall NBA draft picks'],
    ['MVP', 1, 'NBA Most Valuable Player Award winners'], ['Finals MVP', 1, 'NBA Finals Most Valuable Player Award winners']],
  nfl: [['Pro Bowler', 0, 'American Conference Pro Bowl players', 'National Conference Pro Bowl players', 'Unconferenced Pro Bowl players'], ['Hall of Famer', 0, 'Pro Football Hall of Fame inductees'],
    ['Played at Alabama', 0, 'Alabama Crimson Tide football players'], ['Played at Ohio State', 0, 'Ohio State Buckeyes football players'], ['Played at LSU', 0, 'LSU Tigers football players'],
    ['Played at Arkansas', 1, 'Arkansas Razorbacks football players'], ['No. 1 overall pick', 1, 'First overall NFL draft picks'], ['Heisman winner', 1, 'Heisman Trophy winners'],
    ['MVP', 1, 'NFL Most Valuable Player winners'], ['Super Bowl MVP', 1, 'Super Bowl MVPs']],
  cfb: [['All-American', 0, 'All-American college football players'], ['College Football Hall of Famer', 0, 'College Football Hall of Fame inductees'],
    ['NFL Pro Bowler', 0, 'American Conference Pro Bowl players', 'National Conference Pro Bowl players', 'Unconferenced Pro Bowl players'], ['NFL Hall of Famer', 1, 'Pro Football Hall of Fame inductees'],
    ['Heisman winner', 1, 'Heisman Trophy winners'], ['No. 1 NFL draft pick', 1, 'First overall NFL draft picks'], ['NFL MVP', 1, 'NFL Most Valuable Player winners'], ['Super Bowl MVP', 1, 'Super Bowl MVPs']]
};
