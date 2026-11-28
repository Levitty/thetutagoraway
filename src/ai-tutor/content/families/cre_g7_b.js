// ============================================================================
// CRE GRADE 7, B (8 skills): Moses as a leader, prophecies about the Messiah, John the Baptist, the birth and childhood of Jesus,
// worship, and the Church in education and health. Written offline. Every wrong answer names the library misconception it reveals.
// All stay reviewed:false until a CRE teacher signs them off. Facts are those of the named Bible passages; nothing denominational.
// ============================================================================
import { T } from './cre_g7_lib.js';

const M = (...s) => s.map(x => `M_CR7_${x}`);
const LI = 'THE_BI.LEADERSHIP_IN_ISRAEL.', PM = 'THE_EA.PROPHECIES_ABOUT_THE_MES.', JB = 'THE_EA.JOHN_THE_BAPTIST.', BC = 'THE_EA.THE_BIRTH_AND_CHILDHOOD_.', WO = 'THE_CH.SELECTED_FORMS_OF_WORSHI.', CE = 'THE_CH.ROLE_OF_THE_CHURCH_IN_ED.';

export const FAMILIES = [
  ...T('mp', 'THE_BI.LEADERSHIP_IN_ISRAEL.MOSES_PREPARED', M('MP_PALACE', 'MP_BUSH', 'MP_AARON'),
    ['Moses grew up in Pharaoh\'s palace and was called at the burning bush.', 'Aaron helped Moses speak.'], [
      ['Where did Moses grow up?', 'In Pharaoh\'s palace', 'In a village of Israel|0', 'In the desert of Midian|0', 'In a temple|0', 'Moses was brought up in Pharaoh\'s palace.'],
      ['Where did God call Moses to lead Israel?', 'At the burning bush', 'At the Red Sea|1', 'At Mount Sinai with the Ten Commandments|1', 'In Pharaoh\'s court|1', 'God called Moses at the burning bush.'],
      ['Who helped Moses speak to Pharaoh?', 'Aaron', 'Joshua|2', 'Caleb|2', 'Jethro|2', 'Aaron, his brother, helped Moses speak.'],
      ['How was baby Moses saved?', 'He was placed in a basket on the river', 'He was hidden in a cave|0', 'He was sent to Midian|0', 'He was taken to the Temple|0', 'His mother placed him in a basket on the Nile.'],
      ['Whom did Moses lead out of Egypt?', 'The Israelites', 'The Philistines|1', 'The Egyptians|1', 'The Midianites|1', 'Moses led the Israelites out of Egypt.'],
    ], [
      ['A learner says Moses grew up in a village. What is true?', 'He grew up in Pharaoh\'s palace', 'He grew up with his family in Goshen|0', 'He grew up in Midian|0', 'He grew up in the desert|0', 'Moses grew up in Pharaoh\'s palace.'],
      ['God spoke to Moses from a bush that burned but was not burnt up. What is this?', 'The burning bush', 'The pillar of fire|1', 'The plague|1', 'The Passover|1', 'The bush that burned but was not burnt up is the burning bush.'],
      ['Moses said he could not speak well. Who did God send to help?', 'Aaron, his brother', 'Joshua, his helper|2', 'Jethro, his father-in-law|2', 'Miriam, his sister|2', 'God sent Aaron, his brother, to speak for him.'],
      ['Moses led the people through the Red Sea. What is this event called?', 'The Exodus', 'The Exile|1', 'The Passover only|1', 'The Plague|1', 'Leading the people out of Egypt is the Exodus.'],
      ['Moses\' mother put him in a basket. Who found him?', 'Pharaoh\'s daughter', 'Pharaoh\'s wife|0', 'Aaron|0', 'Miriam|0', 'Pharaoh\'s daughter found him.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Moses was saved as a baby.', 'Step 2: He was brought up in the palace.', 'Step 3: So he grew up in a village of Israel.', 'He grew up in Pharaoh\'s palace.', 2],
      ['Which step is the mistake?', 'Step 1: God called Moses.', 'Step 2: The call came from a burning bush.', 'Step 3: So God called him at the Red Sea.', 'God called him at the burning bush.', 2],
      ['Which step is the mistake?', 'Step 1: Moses felt he could not speak well.', 'Step 2: God sent a helper.', 'Step 3: So Joshua spoke to Pharaoh.', 'Aaron helped Moses speak.', 2],
      ['Which step is the mistake?', 'Step 1: Moses was prepared by God.', 'Step 2: He was taught in the palace.', 'Step 3: So he needed no help from God.', 'God prepared and helped him.', 2],
      ['Which step is the mistake?', 'Step 1: The Israelites were slaves.', 'Step 2: Moses led them out of Egypt.', 'Step 3: So the Egyptians led them out.', 'Moses led them out.', 2],
    ], [null, 'a', 'b']),
  ...T('mq', 'THE_BI.LEADERSHIP_IN_ISRAEL.MOSES_QUALITIES', M('MQ_PRIDE', 'MQ_LEADER', 'MQ_FEAR'),
    ['Moses was humble and obeyed God.', 'A good leader is honest and fair.'], [
      ['Which quality did Moses show?', 'Humility and obedience to God', 'Pride|0', 'Greed|0', 'Laziness|0', 'Moses was humble and obeyed God.'],
      ['What should a good leader be?', 'Honest and fair', 'Strict and feared|1', 'Popular at any cost|1', 'Clever at hiding mistakes|1', 'A good leader is honest and fair.'],
      ['Who helped Moses lead the people?', 'God and people such as Aaron', 'Nobody helped him|2', 'Only soldiers|2', 'Only Pharaoh|2', 'God and people such as Aaron helped Moses lead.'],
      ['Which quality helps a leader to lead well?', 'Patience', 'Anger|1', 'Laziness|1', 'Pride|1', 'Patience helps a leader lead well.'],
      ['What did Moses do when the people were in trouble?', 'He prayed to God for them', 'He left them|2', 'He hid from them|2', 'He blamed them only|2', 'Moses prayed to God for the people.'],
    ], [
      ['A class captain shares equally and listens. Which quality of Moses is this?', 'Fairness and care', 'Pride|1', 'Popularity|1', 'Strictness|1', 'Sharing fairly and listening is fairness and care.'],
      ['A leader takes money meant for the school. What is this?', 'Dishonesty', 'Integrity|1', 'Humility|1', 'Obedience|1', 'Taking school money is dishonesty.'],
      ['Moses obeyed God even when it was hard. Which quality is this?', 'Obedience', 'Pride|0', 'Laziness|0', 'Greed|0', 'Obeying God when it is hard is obedience.'],
      ['A learner says leaders never need help. What can you say?', 'Moses was helped by God and others', 'He is right|2', 'Moses led alone|2', 'Leaders must hide their weakness|2', 'Moses was helped by God and others.'],
      ['Which leader should we choose, as Moses teaches?', 'One of integrity', 'One who promises gifts|1', 'One who is popular|1', 'One who shouts the loudest|1', 'Choose a leader of integrity.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Moses led the Israelites.', 'Step 2: He was humble.', 'Step 3: So a good leader is proud.', 'A good leader is humble.', 2],
      ['Which step is the mistake?', 'Step 1: A leader serves people.', 'Step 2: A leader should be honest.', 'Step 3: So a leader may cheat to win.', 'A leader should not cheat.', 2],
      ['Which step is the mistake?', 'Step 1: Moses prayed for the people.', 'Step 2: Prayer was part of his leading.', 'Step 3: So Moses never prayed.', 'Moses prayed.', 2],
      ['Which step is the mistake?', 'Step 1: Moses had a helper, Aaron.', 'Step 2: Others also helped.', 'Step 3: So Moses led entirely alone.', 'God and others helped him.', 2],
      ['Which step is the mistake?', 'Step 1: We choose leaders.', 'Step 2: We should choose honest ones.', 'Step 3: So we choose those who give us gifts to vote.', 'We choose leaders of integrity.', 2],
    ], [null, 'c', 'c']),
  ...T('ms', 'THE_EA.PROPHECIES_ABOUT_THE_MES.MESSIAH_PROPHECY', M('MS_BETHLEHEM', 'MS_VIRGIN', 'MS_FULFIL'),
    ['Micah 5:2 names Bethlehem; Isaiah 7:14 speaks of a virgin and Immanuel.', 'Fulfilled means came true.'], [
      ['Which town did Micah 5:2 name as the Messiah\'s birthplace?', 'Bethlehem', 'Nazareth|0', 'Jerusalem|0', 'Capernaum|0', 'Micah 5:2 names Bethlehem as the Messiah\'s birthplace.'],
      ['Which prophet said a virgin would bear a son called Immanuel?', 'Isaiah', 'Micah|1', 'Elijah|1', 'Jeremiah|1', 'Isaiah said a virgin would bear a son called Immanuel.'],
      ['What does "fulfilled" mean?', 'Came true', 'Was forgotten|2', 'Was written down|2', 'Was denied|2', 'Fulfilled means came true.'],
      ['What does Immanuel mean?', 'God with us', 'God above us|1', 'God far away|1', 'God of Israel only|1', 'Immanuel means God with us.'],
      ['What is a prophet?', 'A messenger who speaks for God', 'A king of Israel|2', 'A priest in the Temple|2', 'A person who tells fortunes|2', 'A prophet is a messenger who speaks for God.'],
    ], [
      ['A learner says Jesus was born in Bethlehem. Which prophecy came true?', 'Micah 5:2', 'Isaiah 7:14|0', 'Psalm 23:1|0', 'Jonah 1:1|0', 'Jesus\' birth in Bethlehem fulfilled Micah 5:2.'],
      ['Isaiah said a virgin would bear a son. Which child do Christians say this is?', 'Jesus', 'John the Baptist|1', 'Moses|1', 'Samuel|1', 'Christians say Isaiah\'s prophecy is about Jesus.'],
      ['A teacher says the prophecy was fulfilled. What does she mean?', 'It came true', 'It was forgotten|2', 'It was changed|2', 'It was denied|2', 'Fulfilled means it came true.'],
      ['Which name does Isaiah 9:6 give the Messiah?', 'Prince of Peace', 'King of War|2', 'Lord of Wealth|2', 'Son of David only|2', 'Isaiah 9:6 calls the Messiah Prince of Peace.'],
      ['The Old Testament prophets spoke about whom?', 'The coming Messiah', 'The Roman emperor|2', 'The kings of Egypt|2', 'Only their own times|2', 'The prophets spoke about the coming Messiah.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Micah spoke about the Messiah.', 'Step 2: He named a town.', 'Step 3: So the town was Nazareth.', 'Micah named Bethlehem.', 2],
      ['Which step is the mistake?', 'Step 1: Isaiah spoke of a virgin\'s son.', 'Step 2: He was called Immanuel.', 'Step 3: So Moses said this.', 'Isaiah said this.', 2],
      ['Which step is the mistake?', 'Step 1: A prophecy is spoken before.', 'Step 2: It is fulfilled when it comes true.', 'Step 3: So a fulfilled prophecy is forgotten.', 'Fulfilled means came true.', 2],
      ['Which step is the mistake?', 'Step 1: Immanuel is a name.', 'Step 2: It means God with us.', 'Step 3: So it means God is far away.', 'It means God with us.', 2],
      ['Which step is the mistake?', 'Step 1: Prophets spoke for God.', 'Step 2: Some foretold the Messiah.', 'Step 3: So prophets were Roman soldiers.', 'Prophets spoke for God.', 2],
    ], [null, 'a', 'b']),
  ...T('jb', 'THE_EA.JOHN_THE_BAPTIST.JOHN_BAPTIST', M('JB_PARENTS', 'JB_ROLE', 'JB_MESSAGE'),
    ['John was the son of Zechariah and Elizabeth.', 'John prepared the way for the Messiah.'], [
      ['Who were the parents of John the Baptist?', 'Zechariah and Elizabeth', 'Joseph and Mary|0', 'Abraham and Sarah|0', 'Joachim and Anna|0', 'John\'s parents were Zechariah and Elizabeth.'],
      ['What was John\'s role?', 'To prepare the way for the Messiah', 'To be the Messiah|1', 'To be a king|1', 'To be a priest in the Temple|1', 'John prepared the way for the Messiah.'],
      ['What did John tell people to do?', 'Repent and share', 'Seek wealth|2', 'Keep the law without changing|2', 'Leave their homes|2', 'John told people to repent and share.'],
      ['Which angel told Zechariah about John\'s birth?', 'Gabriel', 'Michael|0', 'Raphael|0', 'Elijah|0', 'The angel Gabriel told Zechariah.'],
      ['What did John tell tax collectors?', 'Collect no more than is due', 'Take as much as possible|2', 'Stop working|2', 'Give all their money to the Temple|2', 'John told tax collectors to collect no more than is due.'],
    ], [
      ['Gabriel told Zechariah that Elizabeth would have a son. What was he named?', 'John', 'Zechariah, after his father|0', 'Jesus|0', 'James|0', 'Elizabeth\'s son was named John.'],
      ['A learner says John was the Messiah. What is true?', 'John prepared the way for the Messiah', 'He was the promised Messiah|1', 'He was a king in Judea|1', 'He was Elijah come back from heaven|1', 'John prepared the way for the Messiah; he was not the Messiah.'],
      ['John told those with two coats to do what?', 'Share with those who have none', 'Keep both coats|2', 'Sell them for a good price|2', 'Give them to the Temple|2', 'John said share with those who have none.'],
      ['John told soldiers not to do what?', 'Take by force or accuse falsely', 'Keep their clothes and food|2', 'Share food with the poor|2', 'Pray before every battle|2', 'John told soldiers not to take by force or accuse falsely.'],
      ['John\'s message was to turn from sin. What is this called?', 'Repentance', 'Revenge|2', 'Baptism only|2', 'Fasting|2', 'Turning from sin is repentance.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Gabriel told Zechariah about a son.', 'Step 2: His wife was Elizabeth.', 'Step 3: So John\'s parents were Joseph and Mary.', 'His parents were Zechariah and Elizabeth.', 2],
      ['Which step is the mistake?', 'Step 1: John preached by the Jordan.', 'Step 2: He called people to repent.', 'Step 3: So John was the Messiah.', 'John prepared the way for the Messiah.', 2],
      ['Which step is the mistake?', 'Step 1: John taught people to share.', 'Step 2: He taught tax collectors to be fair.', 'Step 3: So he taught people to take what they could.', 'He taught fairness and sharing.', 2],
      ['Which step is the mistake?', 'Step 1: John baptised people.', 'Step 2: His baptism was a sign of repentance.', 'Step 3: So baptism meant nothing.', 'It was a sign of repentance.', 2],
      ['Which step is the mistake?', 'Step 1: Elizabeth was old.', 'Step 2: God gave her a son.', 'Step 3: So John was born by chance.', 'God gave her a son.', 2],
    ], ['d', 'a', 'b']),
  ...T('jr', 'THE_EA.THE_BIRTH_AND_CHILDHOOD_.JESUS_BIRTH', M('JBR_PLACE', 'JBR_ANGEL', 'JBR_DEDICATION'),
    ['Jesus was born in Bethlehem; Gabriel told Mary.', 'Jesus was dedicated at the Temple in Jerusalem.'], [
      ['Where was Jesus born?', 'Bethlehem', 'Nazareth|0', 'Jerusalem|0', 'Egypt|0', 'Jesus was born in Bethlehem.'],
      ['Which angel told Mary she would bear Jesus?', 'Gabriel', 'Michael|1', 'Raphael|1', 'Elijah|1', 'The angel Gabriel told Mary.'],
      ['Where was baby Jesus dedicated?', 'In the Temple at Jerusalem', 'In the River Jordan|2', 'In Nazareth|2', 'In Bethlehem|2', 'Jesus was dedicated in the Temple at Jerusalem.'],
      ['Where was baby Jesus laid after birth?', 'In a manger', 'In a palace|0', 'In a temple|0', 'In a cradle at home in Nazareth|0', 'Baby Jesus was laid in a manger.'],
      ['Who first heard the angels\' message about Jesus\' birth?', 'Shepherds', 'Kings|0', 'Soldiers|0', 'Priests|0', 'Shepherds first heard the angels\' message.'],
    ], [
      ['Mary and Joseph travelled to Bethlehem. Why did Jesus end up born there?', 'They went there for the census', 'They lived there always|0', 'To visit Elizabeth|0', 'They fled from soldiers|0', 'Mary and Joseph went to Bethlehem for the census.'],
      ['An angel told Mary she would have a son. Who was the angel?', 'Gabriel', 'Michael|1', 'Raphael|1', 'Elijah|1', 'The angel was Gabriel.'],
      ['Simeon and Anna blessed baby Jesus. Where were they?', 'In the Temple', 'In Bethlehem|2', 'In Egypt|2', 'In Nazareth|2', 'Simeon and Anna were in the Temple.'],
      ['Jesus\' parents dedicated Him to God. What do some churches do today?', 'Dedicate babies to God', 'Only baptise adults|2', 'Do nothing for babies|2', 'Only name babies at home|2', 'Some churches dedicate babies to God, as Jesus\' parents did.'],
      ['Which group visited baby Jesus in the manger?', 'Shepherds', 'Fishermen|0', 'Soldiers|0', 'Priests|0', 'Shepherds visited baby Jesus in the manger.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Jesus was born in a small town.', 'Step 2: The town was Bethlehem.', 'Step 3: So He was born in Nazareth.', 'He was born in Bethlehem.', 2],
      ['Which step is the mistake?', 'Step 1: An angel visited Mary.', 'Step 2: The angel was Gabriel.', 'Step 3: So it was Michael.', 'It was Gabriel.', 2],
      ['Which step is the mistake?', 'Step 1: Jesus was dedicated as a baby.', 'Step 2: It was done at the Temple.', 'Step 3: So it was done in the River Jordan.', 'It was done at the Temple.', 2],
      ['Which step is the mistake?', 'Step 1: There was no room at the inn.', 'Step 2: Jesus was laid in a manger.', 'Step 3: So He was laid in a palace bed.', 'He was laid in a manger.', 2],
      ['Which step is the mistake?', 'Step 1: Angels announced the birth.', 'Step 2: Shepherds heard first.', 'Step 3: So kings heard first.', 'Shepherds heard first.', 2],
    ], ['c', 'a', 'b']),
  ...T('jt', 'THE_EA.THE_BIRTH_AND_CHILDHOOD_.JESUS_TEMPLE', M('JT_AGE', 'JT_DAYS', 'JT_HOME'),
    ['Jesus was twelve; His parents found Him after three days.', 'He went home and obeyed His parents.'], [
      ['How many years old was Jesus when He stayed in the Temple?', 'Twelve years', 'Six years|0', 'Thirty years|0', 'Eight years|0', 'Jesus was twelve years old.'],
      ['After how many days did His parents find Him?', 'Three days', 'One day|1', 'Seven days|1', 'Forty days|1', 'His parents found Him after three days.'],
      ['What did Jesus do after His parents found Him?', 'Went home and obeyed them', 'Stayed in the Temple|2', 'Went to John the Baptist|2', 'Became a priest|2', 'Jesus went home with them and obeyed them.'],
      ['Whom was Jesus listening to and asking questions?', 'The teachers in the Temple', 'The soldiers|2', 'The merchants|2', 'The shepherds|2', 'Jesus listened to the teachers in the Temple and asked them questions.'],
      ['What did Jesus say He must be about?', 'His Father\'s house', 'His own house|2', 'Joseph\'s workshop|2', 'The synagogue at Nazareth|2', 'Jesus said He must be in His Father\'s house.'],
    ], [
      ['At which feast did Jesus\' family go to Jerusalem?', 'The Passover', 'The harvest|0', 'A wedding|0', 'The census|0', 'The family went to Jerusalem for the Passover.'],
      ['Where did Mary and Joseph find Jesus?', 'In the Temple among the teachers', 'On the road|1', 'With their relatives|1', 'At home|1', 'They found Him in the Temple among the teachers.'],
      ['Jesus obeyed His parents after this. What value does this teach?', 'Obedience', 'Pride|2', 'Independence|2', 'Laziness|2', 'Going home and obeying teaches obedience.'],
      ['The teachers were amazed. At what?', 'His understanding and answers', 'His clothes|2', 'His singing|2', 'His age|2', 'The teachers were amazed at His understanding and answers.'],
      ['Why were His parents worried?', 'They could not find Him', 'He was sick|1', 'He was lost in the desert|1', 'He had broken a rule|1', 'His parents were worried because they could not find Him.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Jesus went to Jerusalem at twelve.', 'Step 2: He stayed in the Temple.', 'Step 3: So He was six years old.', 'He was twelve.', 2],
      ['Which step is the mistake?', 'Step 1: His parents looked for Him.', 'Step 2: They found Him in the Temple.', 'Step 3: So they found Him after one day.', 'They found Him after three days.', 2],
      ['Which step is the mistake?', 'Step 1: Jesus was found.', 'Step 2: He went home with them.', 'Step 3: So He disobeyed them.', 'He obeyed them.', 2],
      ['Which step is the mistake?', 'Step 1: Jesus listened to the teachers.', 'Step 2: He asked questions.', 'Step 3: So He knew nothing at all.', 'The teachers were amazed at His understanding.', 2],
      ['Which step is the mistake?', 'Step 1: Jesus said He must be in His Father\'s house.', 'Step 2: This shows His closeness to God.', 'Step 3: So He did not care about His parents.', 'He went home and obeyed them.', 2],
    ], [null, 'd', 'e']),
  ...T('wf', 'THE_CH.SELECTED_FORMS_OF_WORSHI.WORSHIP_FORMS', M('WF_FASTING', 'WF_PRAYER', 'WF_THANKS'),
    ['Jesus taught to pray and fast without showing off.', 'Praise and thanksgiving honour God.'], [
      ['How should one fast, as Jesus taught?', 'Quietly, without showing off', 'Telling everyone so they pray too|0', 'Only in public where all can see|0', 'Only on a feast day|0', 'Jesus taught to fast quietly, without showing off.'],
      ['What is prayer?', 'Talking with God', 'Only asking for things|1', 'Only reading|1', 'Only singing|1', 'Prayer is talking with God.'],
      ['What is thanksgiving?', 'Thanking God for what He has done', 'Asking God for more things|2', 'Telling God our troubles|2', 'Saying sorry to God|2', 'Thanksgiving is thanking God for what He has done.'],
      ['What is fasting?', 'Going without food to draw near to God', 'Eating less to lose weight|0', 'Sleeping late on a day of rest|0', 'Giving food away to the needy|0', 'Fasting is going without food for a time to draw near to God.'],
      ['Which is a form of worship?', 'Praise and prayer', 'Cheating|1', 'Gossip|1', 'Fighting|1', 'Praise and prayer are forms of worship.'],
    ], [
      ['A boy fasts and tells everyone to be praised. What did Jesus teach?', 'To fast quietly', 'To announce it|0', 'To do it for praise|0', 'To stop fasting|0', 'Jesus taught to fast quietly, not for praise.'],
      ['Wanjiru talks with God every morning. What is this?', 'Prayer', 'Fasting|1', 'Preaching|1', 'Singing|1', 'Talking with God is prayer.'],
      ['A choir thanks God for a good harvest. What is this?', 'Thanksgiving', 'Fasting|2', 'Confession|2', 'Asking|2', 'Thanking God for a harvest is thanksgiving.'],
      ['Jesus taught His followers the Lord\'s Prayer. Where is it?', 'Matthew 6:9-13', 'Genesis 1:1|1', 'Psalm 23|1', 'Exodus 20|1', 'The Lord\'s Prayer is in Matthew 6:9-13.'],
      ['A family sings praise at home. What are they doing?', 'Worshipping God', 'Wasting time|1', 'Fasting|1', 'Only entertainment|1', 'Singing praise is worshipping God.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Jesus taught about fasting.', 'Step 2: He said not to look gloomy.', 'Step 3: So we must show everyone we fast.', 'We fast quietly.', 2],
      ['Which step is the mistake?', 'Step 1: Prayer is speaking to God.', 'Step 2: It includes thanks and requests.', 'Step 3: So prayer is only asking for things.', 'Prayer is talking with God.', 2],
      ['Which step is the mistake?', 'Step 1: Thanksgiving honours God.', 'Step 2: It remembers what He has done.', 'Step 3: So thanksgiving is complaining.', 'Thanksgiving is thanking God.', 2],
      ['Which step is the mistake?', 'Step 1: Fasting is going without food.', 'Step 2: It is done to draw near to God.', 'Step 3: So fasting means eating more.', 'Fasting means going without food for a time.', 2],
      ['Which step is the mistake?', 'Step 1: Worship takes many forms.', 'Step 2: Praise and prayer are two.', 'Step 3: So worship is only for church buildings.', 'Worship can be at home, church and school.', 2],
    ], ['c', 'a', 'b']),
  ...T('cs', 'THE_CH.ROLE_OF_THE_CHURCH_IN_ED.CHURCH_SERVICE', M('CS_SCHOOLS', 'CS_BARRIER', 'CS_SOLUTION'),
    ['Churches started many schools and hospitals in Kenya.', 'Barriers include poverty and long distances.'], [
      ['What did the Church start in Kenya?', 'Many schools and hospitals', 'No schools or hospitals|0', 'Only churches|0', 'Only shops|0', 'The Church started many schools and hospitals in Kenya.'],
      ['Which is a barrier to mission work?', 'Poverty and long distances', 'Enough workers for every place|1', 'Good roads to every village|1', 'Plenty of money for every need|1', 'Poverty and long distances are barriers to mission work.'],
      ['Which is a way to answer the barriers?', 'Training workers and working together', 'Giving up the work because it is hard|2', 'Each church working alone|2', 'Waiting for the government|2', 'Training workers and working together answer the barriers.'],
      ['Which helps the Church to serve the sick?', 'Running clinics and hospitals', 'Closing the clinics|0', 'Only praying, not treating|0', 'Ignoring the sick|0', 'Running clinics and hospitals serves the sick.'],
      ['Why did missionaries start schools?', 'To teach people to read and know God', 'Only to train pastors|0', 'Only to make money|0', 'Only for the children of missionaries|0', 'Missionaries started schools so people could read and know God.'],
    ], [
      ['A church builds a school in a village. What is this?', 'Service in education', 'Wasting money|0', 'Only for church members|0', 'Business|0', 'Building a school is service in education.'],
      ['A church clinic treats the poor free. What is this?', 'Service in health', 'Business|0', 'Politics|0', 'Advertising|0', 'Free treatment for the poor is service in health.'],
      ['A mission station is far and roads are bad. What barrier is this?', 'Long distances', 'Too many workers|1', 'Too much money|1', 'Good roads|1', 'Far stations and bad roads are the barrier of long distances.'],
      ['A church lacks workers. What can help?', 'Training and sending more workers', 'Closing the work|2', 'Waiting alone|2', 'Blaming others|2', 'Training and sending more workers helps.'],
      ['Different churches work together to build a hospital. What is this?', 'A good answer to barriers', 'A mistake|2', 'A quarrel|2', 'A waste|2', 'Churches working together answer the barriers well.'],
    ], [
      ['Which step is the mistake?', 'Step 1: Missionaries came to Kenya.', 'Step 2: They started schools.', 'Step 3: So churches started no schools.', 'Churches started many schools.', 2],
      ['Which step is the mistake?', 'Step 1: Mission work meets barriers.', 'Step 2: Poverty is one.', 'Step 3: So poverty helps mission work.', 'Poverty is a barrier.', 2],
      ['Which step is the mistake?', 'Step 1: Barriers can be answered.', 'Step 2: Training workers helps.', 'Step 3: So the work should be given up.', 'Training and working together help.', 2],
      ['Which step is the mistake?', 'Step 1: Churches run clinics.', 'Step 2: They treat the sick.', 'Step 3: So they avoid the sick.', 'They care for the sick.', 2],
      ['Which step is the mistake?', 'Step 1: Education helps people.', 'Step 2: Churches helped educate.', 'Step 3: So churches kept people from learning.', 'Churches helped people learn.', 2],
    ], ['c', 'a', 'b']),
];
