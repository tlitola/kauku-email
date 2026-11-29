import { FC } from 'react';
import { Text } from '../components/Text';
import { Email } from '../components/Email';
import { Section, SectionsWrapper } from '../components/Section';
import { Link, MailTo, Tel } from '../components/Link';
import { InfoText } from '../components/InfoText';
import { Li, List } from '../components/List';

const webVersionUrl = 'https://www.kauku.fi/2026/11/30/kauka-kuuttien-talvikirje/';

export const Template: FC = () => (
	<Email
		titleShort="Kuuttien talvikirje"
		title="Kauka-Kuuttien talvikirje"
		heroImage="https://www.kauku.fi/wp-content/uploads/adventtikalenteri26_kalenteripuput.png"
		heroAlt=""
		imageSource="Suomen Partiolaiset"
		webVersionurl={webVersionUrl}
	>
		<SectionsWrapper final alternateColors>
			<Section>
				<InfoText>
					<Link href={webVersionUrl}>The English version is available on our website</Link>
				</InfoText>
				<Text>
					Joulu lähestyy jo kovaa vauhtia ja partiokausi lähestyy loppuaan. Kauka-Kuuttien viimeiset kokoukset
					järjestetään viikolla 50. Sitä ennen on kuitenkin vielä muutama asia muistettavaksi!
				</Text>
				<Text></Text>
				<Text>
					<b>Tässä viestissä</b>
				</Text>
				<List variant="ordered">
					<Li>Adventtikalentereiden myynti päättyy</Li>
					<Li>Itsenäisyyspäivän partiokirkko</Li>
					<Li>Puurojuhla</Li>
					<Li>Kevätkauden ryhmät ja kokousajat</Li>
					<Li>Kepeli 2027 -kesäleiri</Li>
				</List>
			</Section>
			<Section>
				<Section.Title>Adventtikalentereiden myynti päättyy 5.12.</Section.Title>
				<Text>
					<b>Kaikki myymättömät kalenterit on tuotava alkavan viikon (30.11.–4.12.) kokouksiin!</b> Vain puolet
					otetuista kalentereista saa palauttaa.
				</Text>
				<Text>
					Myös maksut on suoritettava tämän viikon aikana viimeistään 5.12. Kalentereiden myynti päättyy 5.12.
				</Text>
				<Text>
					Tilitykset suoritetaan lippukunnan tilille <b>käyttäen jokaisen henkilökohtaista viitettä!</b>
				</Text>
				<Text>
					Mahdollisiin kysymyksiin vastaa kampanjapäällikkö Heitu, p. <Tel>0503554213</Tel> (soitto, wa-viestit,
					tekstarit), <MailTo>heidi.lehtikuja@partio.fi</MailTo>.
				</Text>
			</Section>
			<Section>
				<Section.Title>Itsenäisyyspäivän partiokirkko ja partiolupauksen anto</Section.Title>
				<Text>
					<b>Missä:</b> Suvelan kappeli, Kirstintie 24, Espoo
				</Text>
				<Text>
					<b>Kenelle:</b> Lupauksenantoon ovat tervetulleita kaikki ne ketkä eivät ole antaneet sen ikäkauden lupausta,
					jossa nyt ovat. Ryhmänjohtajanne osaavat auttaa tarvittaessa. Myös huoltajat ovat tervetulleita seuraamaan
					tapahtumaa!
				</Text>
				<Text>
					<b>Milloin: </b> Sunnuntaina 6.12. klo 11:00-12:30
				</Text>
				<Text>
					<b>Ilmoittautuminen:</b> Kuksaan <Link>kuksaan.fi/98990</Link> viimeistään 4.12.
				</Text>
				<Text>
					<b>Miten saavutaan:</b> Parkkitilaa on rajoitetusti, joten menemme yhdessä junalla Kauklahdesta. Juna lähtee
					Kauklahden aseman laiturilta 2/3 klo 10:19, <b>olethan asemalla klo 10:10!</b> <br />
					Tapahtuma loppuu noin 12:30, jolloin lähdemme junalla takaisin kohti Kauklahtea. Viestimme huoltajille
					Whatsappissa, kun tarkempi aikataulu selvenee. Lippukunta maksaa junaliput osallistuville jäsenille.
				</Text>
				<Text>
					<b>Mitä mukaan:</b>
				</Text>
				<List>
					<Li>Partioasu tai tummat siistit vaatteet ja partiohuivi</Li>
					<Li>Vesipullo</Li>
					<Li>Halutessaan pieni välipala</Li>
				</List>
				<Text>Jos lupausta ei halua antaa kirkossa, sen voi tehdä myös puurojuhlan yhteydessä.</Text>
				<Text>
					Mahdollisiin kysymyksiin vastaa Touko, p. <Tel>045 209 3886</Tel>, <MailTo>touko.litola@kauku.fi</MailTo>
				</Text>
				<Text>Nähdään kirkossa!</Text>
			</Section>
			<Section>
				<Section.Title>Puurojuhla</Section.Title>
				<Text>
					Tervetuloa juhlistamaan Kauka-Kuuttien yhteistä kaudenpäätöstä lippukunnan Puurojuhlaan 21.12. kello
					18:00–19:30. Tapahtumaan ovat tervetulleita kaikki lippukuntalaiset perheineen!
				</Text>
				<Text>
					Puurojuhlassa muistelemme mennettä partiokautta, kiitämme ja palkitsemme ansioituneita kuutteja, kokeilemme
					kuinka hyvin Kauka-Kuutit osaavat laulaa ja nautiskelemme herkullista riisipuuroa! Puurojuhlassa voi myös
					antaa partiolupauksen, jos sitä ei itsenäisyyspäivänä päässyt antamaan.
				</Text>
				<Text>
					Puurojuhla järjestetään Kauklahden kappelissa osoitteessa Kauppamäki 1, 02780 Espoo.
					<br />
					Vaikka tilaisuus järjestetään kappelissa, ei tapahtuma ole ohjelmaltaan uskonnollinen ja kaikki
					katsomuksestaan riippumatta ovat tervetulleita tapahtumaan!
				</Text>
				<Text>Puurojuhlan päätteeksi on tarjolla riisipuuroa. Tarjottava riisipuuro on laktoositonta.</Text>
				<Text>
					Ilmoittautuminen puurojuhlaan on auki 16.12. asti. Ilmoittauduttehan tapahtumaan, jotta osaamme varata oikean
					määrän tarjoiltavaa!
				</Text>
				<Link variant="button" location="left" href="https://kuksaan.fi/98992">
					Ilmoittaudu puurojuhlaan
				</Link>
				<Text>
					Mahdollisiin kysymyksiin vastaa Touko, p. <Tel>045 209 3886</Tel>, <MailTo>touko.litola@kauku.fi</MailTo>
				</Text>
			</Section>
			<Section>
				<Section.Title>Kevätkauden ryhmät ja kokousajat</Section.Title>
				<Text>
					Kauka-Kuuttien viikkokokoukset alkavat <b>viikolla 2 (11.1.2027 →)</b> ja jatkuvat viikolle 20 asti
					(23.5.2027). Viikkokokousten aikatauluissa ei tapahdu muutoksia.
				</Text>
				<Text>Kevätkauden 2027 lippukunnan ryhmät ovat:</Text>
				<Text>
					<b>Sudenpennut:</b>
				</Text>
				<List>
					<Li>Tiikerit maanantaisin kello 18:00–19:00.</Li>
				</List>
				<Text>
					<b>Seikkailijat:</b>
				</Text>
				<List>
					<Li>Seikkailijajoukkue Rohkeat Päärynät kokoustavat tiistaisin kello 18:00–19:00</Li>
				</List>
				<Text>
					<b>Tarpojat:</b>
				</Text>
				<List>
					<Li>Tarpojavartio Tähtipanssariketut kokoustavat tuttuun tapaan torstaina kello 18:00–19:00.</Li>
				</List>

				<Text>
					<b>Samoajat:</b>
				</Text>
				<List>
					<Li>Samoajavartio Salama-Ketut kokoontuvat kahden viikon välein keskiviikkoisin.</Li>
				</List>
				<Text>
					<b>Vaeltajat ja Aikuiset:</b>
				</Text>
				<List>
					<Li>
						Kartoitamme tällä hetkellä kiinnostusta aikuispartioon Kauklahden alueella. Jos aihe kiinnostaa, käykää
						vastaamassa oheiseen kyselyyn: <Link>https://forms.gle/jdUuGCsY4ZvCfUvc6</Link>
					</Li>
				</List>
				<Text>
					<b>Perhepartio</b>
				</Text>
				<List>
					<Li>
						Perhepartioryhmä Ketunpennut jatkavat toimintaansa tuttuun tapaan keväällä. Lisätietoa kokouksista on
						luvassa perhepartiolaisten Whatsapissa.
					</Li>
				</List>
				<Text>
					Jos sinulla on kysyttävää ryhmistä, ole yhteydessä ryhmäsi johtajaan tai sähköpostilla{' '}
					<MailTo>info@kauku.fi</MailTo>.
				</Text>
			</Section>
			<Section>
				<Section.Title>Kepeli 2027 -kesäleiri</Section.Title>
				<Text>
					<i>Kaikki tykkäävät Kepelistä</i>, joten Vanhan Espoon partiolaisten, eli Vespan, alueleiri Kepeli tulee taas
					ensi kesänä.
				</Text>
				<Text>
					Leiri pidetään Kavalahden leirikeskuksessa, Inkoossa 2.-8.7.2027. Kaikki ikäkaudet perhepartiolaisista
					aikuisiin ovat tervetulleita parhaalle leirille ikinä!
				</Text>
				<Text>
					Leirin päivämäärät:
					<br />
					Raksa (Rakennusleiri) 1.7.
					<br />
					Leiri 2.-8.7.
				</Text>
				<List>
					<Li>Perhepartio 2.-4.7.</Li>
					<Li>Sudenpennut 2.-5.7.</Li>
					<Li>Seikkailijat 2.-5.7.</Li>
					<Li>Tarpojat 2.-8.7.</Li>
					<Li>Samoajat, vaeltajat & aikuiset 2.-8.7.</Li>
				</List>
				<Text>Laita päivämäärät kalenteriin, lisätietoa leiristä tulossa myöhemmin!</Text>
			</Section>
		</SectionsWrapper>
	</Email>
);

export default Template;
