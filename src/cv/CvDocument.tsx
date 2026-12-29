import { Document, Font, Page, StyleSheet, Text, View } from '@react-pdf/renderer';
import type { Content } from '../data/store';
import type { Lang } from '../i18n';
import { isPlaceholder, stripTodo } from '../utils';

// ATS-friendly: single column, standard fonts, plain-text headings, no icons/tables/images,
// and a linear reading order so parsers extract the text in the right sequence.
const TEAL = '#0e7490';
const NAVY = '#0f172a';

Font.registerHyphenationCallback((word) => [word]);

const s = StyleSheet.create({
  page: { paddingTop: 0, paddingBottom: 24, paddingHorizontal: 42, fontSize: 9.2, fontFamily: 'Helvetica', color: '#1f2937', lineHeight: 1.2 },
  band: { height: 8, backgroundColor: TEAL, marginHorizontal: -42, marginBottom: 16 },
  name: { fontSize: 24, fontFamily: 'Helvetica-Bold', color: NAVY, lineHeight: 1.25, marginBottom: 5 },
  headline: { fontSize: 12, color: TEAL, fontFamily: 'Helvetica-Bold', marginTop: 0 },
  contact: { marginTop: 5, color: '#4b5563', fontSize: 9.1 },
  contactLine: { marginTop: 2 },
  h2: {
    fontSize: 11,
    fontFamily: 'Helvetica-Bold',
    color: TEAL,
    letterSpacing: 0.8,
    marginTop: 8,
    marginBottom: 3,
    borderBottomWidth: 1,
    borderBottomColor: TEAL,
    paddingBottom: 2,
  },
  item: { marginBottom: 4, paddingLeft: 7, borderLeftWidth: 1.5, borderLeftColor: '#a5d8e3' },
  bold: { fontFamily: 'Helvetica-Bold', color: NAVY },
  meta: { color: '#4b5563', fontFamily: 'Helvetica-Oblique' },
  bullet: { flexDirection: 'row', alignItems: 'flex-start', marginTop: 1 },
  dot: { width: 11, flexShrink: 0, color: TEAL },
  grow: { flex: 1 },
});

const labels: Record<Lang, Record<string, string>> = {
  es: {
    profile: 'Perfil profesional',
    experience: 'Experiencia profesional',
    education: 'Educación',
    training: 'Formación complementaria',
    skills: 'Habilidades técnicas',
    softSkills: 'Habilidades blandas',
    languages: 'Idiomas',
    projects: 'Proyectos',
    technologies: 'Tecnologías',
  },
  en: {
    profile: 'Professional Summary',
    experience: 'Professional Experience',
    education: 'Education',
    training: 'Additional Training',
    skills: 'Technical Skills',
    softSkills: 'Soft Skills',
    languages: 'Languages',
    projects: 'Projects',
    technologies: 'Technologies',
  },
};

const strip = (u: string) => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

export default function CvDocument({ content, lang }: { content: Content; lang: Lang }) {
  const { profile, projects } = content;
  const l = labels[lang];

  // Keep a heading with enough following content to avoid a page-bottom orphan.
  const heading = (text: string) => (
    <Text style={s.h2} minPresenceAhead={40}>
      {text}
    </Text>
  );

  const timeline = (items: typeof profile.experience) =>
    items.map((i, idx) => (
      <View key={idx} style={s.item} wrap={false}>
        <Text style={s.bold}>{i.title[lang]}</Text>
        <Text style={s.meta}>
          {[i.place, i.location?.[lang], i.period[lang]].filter(Boolean).join(' | ')}
        </Text>
        {i.description?.[lang] ? <Text>{i.description[lang]}</Text> : null}
        {i.bullets?.map((b, bi) => (
          <View key={bi} style={s.bullet} wrap={false}>
            <Text style={s.dot}>-</Text>
            <Text style={s.grow}>{b[lang]}</Text>
          </View>
        ))}
      </View>
    ));

  const shownProjects = projects.filter((p) => stripTodo(p.title) && stripTodo(p.summary[lang]));
  const headline = profile.headline[lang].replace(/\s·\s/g, ' - ');

  return (
    <Document title={`${profile.name} - CV`} author={profile.name} subject="CV">
      <Page size="A4" style={s.page}>
        <View style={s.band} fixed />
        <Text style={s.name}>{profile.name}</Text>
        <Text style={s.headline}>{headline}</Text>
        <Text style={s.contact}>
          {[profile.location[lang], profile.email].filter(Boolean).join(' | ')}
          {'\n'}
          <Text style={s.contactLine}>
            {[strip(profile.linkedin), strip(profile.github)].filter(Boolean).join(' | ')}
          </Text>
        </Text>

        {heading(l.profile)}
        <Text>{profile.summary[lang]}</Text>

        {heading(l.skills)}
        {profile.skills.map((g, i) => (
          <Text key={i} style={{ marginBottom: 2 }}>
            <Text style={s.bold}>{g.label[lang]}: </Text>
            {g.items.join(', ')}
          </Text>
        ))}

        {heading(l.experience)}
        {timeline(profile.experience)}

        {heading(l.education)}
        {timeline(profile.education)}

        {profile.training.length ? (
          <>
            {heading(l.training)}
            {timeline(profile.training)}
          </>
        ) : null}

        {profile.softSkills?.length ? (
          <>
            {heading(l.softSkills)}
            {profile.softSkills.map((x, i) => (
              <View key={i} style={{ marginBottom: 2 }} wrap={false}>
                <Text>
                  <Text style={s.bold}>{x.title[lang]}</Text>
                  {x.description[lang] ? `: ${x.description[lang]}` : ''}
                </Text>
              </View>
            ))}
          </>
        ) : null}

        {shownProjects.length ? (
          <>
            {heading(l.projects)}
            {shownProjects.map((p, i) => {
              const tech = p.tech.filter((t) => !isPlaceholder(t));
              return (
                <View key={i} style={s.item} wrap={false}>
                  <Text style={s.bold}>{p.title}</Text>
                  <Text>{stripTodo(p.summary[lang])}</Text>
                  {tech.length ? (
                    <Text style={s.meta}>
                      {l.technologies}: {tech.join(', ')}
                    </Text>
                  ) : null}
                </View>
              );
            })}
          </>
        ) : null}

        {heading(l.languages)}
        <Text>{profile.languages.map((x) => `${x.name[lang]}: ${x.level[lang]}`).join(', ')}</Text>
      </Page>
    </Document>
  );
}
