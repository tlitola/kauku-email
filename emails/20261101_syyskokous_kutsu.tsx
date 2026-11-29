import { FC } from 'react';
import { Text } from '../components/Text';
import { Email } from '../components/Email';
import { Section, SectionsWrapper } from '../components/Section';
import { Link } from '../components/Link';
import { InfoText } from '../components/InfoText';
import { Hr } from '../components/Hr';
import { Li, List } from '../components/List';

const webVersionUrl = 'https://www.kauku.fi/2026/11/02/kauka-kuutit-ryn-syyskokous-16-11-2026/';

export const Template: FC = () => (
	<Email
		titleShort="Kauka-Kuuttien syyskokous 16.11."
		title="Kauka-Kuutit ry:n syyskokous 16.11.2026"
		recipients="Lippukunnan jäsenet"
		heroImage="https://www.kauku.fi/wp-content/uploads/kokous_jan_lindstrom-scaled.jpg"
		heroAlt=""
		imageSource="Suomen Partiolaiset – Jan Lindstrom"
		webVersionurl={webVersionUrl}
	>
		<SectionsWrapper final alternateColors={false}>
			<Section>
				<InfoText>
					<Link href={webVersionUrl}>The English version is available on our website</Link>
				</InfoText>
				<Text>
					Tervetuloa partiolippukunta Kauka-Kuutit ry:n sääntömääräiseen syyskokoukseen{' '}
					<b>16.11. klo 19:15 Lippukunnan kololle osoittessa Hansatie 2B.</b>
				</Text>
				<Text>
					Lippukunnan sääntöjen mukaan kaikilla lippukunnan jäsenillä on kokouksessa puheoikeus. Äänioikeus on kaikilla
					15 vuotta täyttäneillä jäsenillä.
				</Text>
				<Text>Kutsun liitteenä olevat asiakirjat toimitetaan erikseen.</Text>
				<Text>Toivottavasti näemme kokouksessa!</Text>
				<Text>
					Espoossa 16. marraskuuta 2026 <br />
					Kauka-Kuutit ry:n hallitus
				</Text>
			</Section>
			<Hr />
			<Section>
				<Section.SubTitle>Esityslista</Section.SubTitle>
				<List variant="ordered">
					<Li>Kokouksen avaus</Li>
					<Li>Kokouksen laillisuuden ja päätösvaltaisuuden toteaminen</Li>
					<Li>Kokouksen puheenjohtajan, sihteerin, pöytäkirjantarkastajien (2) sekä ääntenlaskijoiden (2) valinta</Li>
					<Li>Kokouksen työjärjestyksen hyväksyminen</Li>
					<Li>Toimintasuunnitelman hyväksyminen vuodelle 2027</Li>
					<Li>Talousarvion vahvistaminen vuodelle 2027</Li>
					<Li>Lippukunnanjohtajan valinta toimivuodelle 2027</Li>
					<Li>Hallituksen jäsenten valinta toimivuodelle 2027</Li>
					<Li>Toiminnantarkastajien valinta toimivuodelle 2027</Li>
					<Li>
						Muut vastuuhenkilöt toimivuodelle 2027 <br />
						Kokousta pyydetään antamaan hallitukselle valtuus nimetä henkilöitä erilaisiin lippukunnan pesteihin ja
						lippukunnan ulkopuolisiin edustustehtäviin.
					</Li>
					<Li>Muut esille tulevat asiat</Li>
					<Li>Kokouksen päättäminen</Li>
				</List>
			</Section>
		</SectionsWrapper>
	</Email>
);

export default Template;
