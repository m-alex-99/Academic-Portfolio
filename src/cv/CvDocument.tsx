import { Document, Link, Page, StyleSheet, Text, View } from '@react-pdf/renderer';
import type { Content } from '../data/store';
import type { Lang } from '../i18n';
import { isPlaceholder, stripTodo } from '../utils';

const ACCENT = '#0e7490';

const s = StyleSheet.create({
  page: { padding: 40, fontSize: 9.5, fontFamily: 'Helvetica', color: '#1e293b', lineHeight: 1.4 },
  name: { fontSize: 22, fontFamily: 'Helvetica-Bold', color: '#0f172a' },
  headline: { fontSize: 11.5, marginTop: 2 },
  tagline: { fontSize: 9, color: '#64748b', marginTop: 2 },
  contact: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 6, color: '#334155' },
  contactItem: { marginRight: 12, color: '#334155', textDecoration: 'none' },
  h2: {
    fontSize: 10,
    fontFamily: 'Helvetica-Bold',
    color: ACCENT,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginTop: 14,
    marginBottom: 5,
    borderBottomWidth: 0.5,
    borderBottomColor: '#cbd5e1',
    paddingBottom: 2,
  },
  item: { marginBottom: 7 },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  bold: { fontFamily: 'Helvetica-Bold' },
  muted: { color: '#64748b' },
  bullet: { flexDirection: 'row', marginTop: 1.5 },
  dot: { width: 10 },
  grow: { flex: 1 },
});

const labels: Record<Lang, Record<string, string>> = {
  es: {
    profile: 'Perfil',
    experience: 'Experiencia',
    education: 'Formación',
    training: 'Otras formaciones',
    skills: 'Habilidades técnicas',
    softSkills: 'Habilidades blandas',
    languages: 'Idiomas',
    projects: 'Proyectos',
  },
  en: {
    profile: 'Profile',
    experience: 'Experience',
    education: 'Education',
    training: 'Additional training',
    skills: 'Technical skills',
    softSkills: 'Soft skills',
    languages: 'Languages',
    projects: 'Projects',
  },
};

export default function CvDocument({ content, lang }: { content: Content; lang: Lang }) {
  const { profile, projects } = content;
  const l = labels[lang];
  const timeline = (items: typeof profile.experience) =>
    items.map((i, idx) => (
      <View key={idx} style={s.item} wrap={false}>
        <View style={s.row}>
          <Text style={s.bold}>{i.title[lang]}</Text>
          <Text style={s.muted}>{i.period[lang]}</Text>
        </View>
        <Text style={s.muted}>{i.place}</Text>
        {i.description ? <Text>{i.description[lang]}</Text> : null}
        {i.bullets?.map((b, bi) => (
          <View key={bi} style={s.bullet}>
            <Text style={s.dot}>•</Text>
            <Text style={s.grow}>{b[lang]}</Text>
          </View>
        ))}
      </View>
    ));

  const shownProjects = projects.filter((p) => !isPlaceholder(p.title) && stripTodo(p.summary[lang]));

  return (
    <Document title={`${profile.name} - CV`} author={profile.name}>
      <Page size="A4" style={s.page}>
        <Text style={s.name}>{profile.name}</Text>
        <Text style={s.headline}>{profile.headline[lang]}</Text>
        <Text style={s.tagline}>{profile.tagline[lang]}</Text>
        <View style={s.contact}>
          <Text style={s.contactItem}>{profile.location}</Text>
          <Link src={`mailto:${profile.email}`} style={s.contactItem}>
            {profile.email}
          </Link>
          <Link src={profile.linkedin} style={s.contactItem}>
            {profile.linkedin.replace(/^https?:\/\/(www\.)?/, '')}
          </Link>
          <Link src={profile.github} style={s.contactItem}>
            {profile.github.replace(/^https?:\/\/(www\.)?/, '')}
          </Link>
        </View>

        <Text style={s.h2}>{l.profile}</Text>
        <Text>{profile.summary[lang]}</Text>

        <Text style={s.h2}>{l.experience}</Text>
        {timeline(profile.experience)}

        <Text style={s.h2}>{l.education}</Text>
        {timeline(profile.education)}

        {profile.training.length ? (
          <>
            <Text style={s.h2}>{l.training}</Text>
            {timeline(profile.training)}
          </>
        ) : null}

        <Text style={s.h2}>{l.skills}</Text>
        {profile.skills.map((g, i) => (
          <Text key={i} style={{ marginBottom: 2 }}>
            <Text style={s.bold}>{g.label[lang]}: </Text>
            {g.items.join(', ')}
          </Text>
        ))}

        {profile.softSkills?.length ? (
          <>
            <Text style={s.h2}>{l.softSkills}</Text>
            {profile.softSkills.map((x, i) => (
              <Text key={i} style={{ marginBottom: 2 }}>
                <Text style={s.bold}>{x.title[lang]}</Text>
                {x.description[lang] ? ` — ${x.description[lang]}` : ''}
              </Text>
            ))}
          </>
        ) : null}

        {shownProjects.length ? (
          <>
            <Text style={s.h2}>{l.projects}</Text>
            {shownProjects.map((p) => (
              <View key={p.slug} style={s.item} wrap={false}>
                <Text>
                  <Text style={s.bold}>{p.title}</Text>
                  <Text style={s.muted}> ({p.tech.filter((t) => !isPlaceholder(t)).join(', ')})</Text>
                </Text>
                <Text>{stripTodo(p.summary[lang])}</Text>
              </View>
            ))}
          </>
        ) : null}

        <Text style={s.h2}>{l.languages}</Text>
        <Text>{profile.languages.map((x) => `${x.name[lang]} (${x.level[lang]})`).join('  ·  ')}</Text>
      </Page>
    </Document>
  );
}
