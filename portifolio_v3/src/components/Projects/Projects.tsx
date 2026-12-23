import styles from './Projects.module.css';
import { projects } from './ArrayProjects';
import { useEffect, useRef, useState } from 'react';
import { FaGithub } from "react-icons/fa";
import { FiChevronLeft, FiChevronRight, FiExternalLink, FiX } from "react-icons/fi";
import { motion } from 'framer-motion';

type Project = (typeof projects)[number];

const languageCounts = projects.reduce<Record<string, number>>((counts, project) => {
  project.languages.forEach((language) => {
    counts[language] = (counts[language] ?? 0) + 1;
  });
  return counts;
}, {});
const languageUsage = Object.entries(languageCounts)
  .map(([name, count]) => ({ name, count }))
  .sort((first, second) => second.count - first.count || first.name.localeCompare(second.name));
const maxLanguageUsage = Math.max(...languageUsage.map(({ count }) => count), 1);

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedProject && !dialog.open) {
      dialog.showModal();
    } else if (!selectedProject && dialog.open) {
      dialog.close();
    }
  }, [selectedProject]);

  const scrollProjects = (direction: 'left' | 'right') => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    carousel.scrollBy({
      left: direction === 'left' ? -carousel.clientWidth : carousel.clientWidth,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="projects"
      className={styles.projects}
    >
      <motion.span 
        variants={itemVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >PROJETOS</motion.span>

      <motion.h2 
        variants={itemVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >Projetos em Destaque</motion.h2>

      <motion.div
        className={styles.languageOverview}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.5 }}
      >
        <div className={styles.languageHeader}>
          <div>
            <span className={styles.eyebrow}>LINGUAGENS NOS PROJETOS</span>
            <h3>Linguagens usadas</h3>
          </div>
          <p>O gráfico é atualizado com as linguagens cadastradas em cada projeto.</p>
        </div>

        <div className={styles.languageList}>
          {languageUsage.map(({ name, count }, index) => (
            <div className={styles.languageRow} key={name}>
              <div className={styles.languageLabel}>
                <span className={name === 'Java' ? styles.javaLabel : undefined}>{name}</span>
                <span>{count} {count === 1 ? 'projeto' : 'projetos'}</span>
              </div>
              <div
                className={styles.languageTrack}
                role="progressbar"
                aria-label={`${name}: ${count} ${count === 1 ? 'projeto publicado' : 'projetos publicados'}`}
                aria-valuemin={0}
                aria-valuemax={maxLanguageUsage}
                aria-valuenow={count}
              >
                <motion.div
                  className={`${styles.languageBar} ${name === 'Java' ? styles.javaBar : ''}`}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${(count / maxLanguageUsage) * 100}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.1, ease: 'easeOut' }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className={styles.javaFocus}>
          <span className={styles.javaMark}>Java</span>
          <p>
            Java também é um dos meus focos atuais de estudo, e estou preparando
            novos projetos para compartilhar por aqui.
          </p>
        </div>
      </motion.div>

      <div className={styles.carouselHeader}>
        <p>Explore os projetos e selecione um cartão para ver mais informações.</p>
        <div className={styles.carouselControls} aria-label="Navegação dos projetos">
          <button
            type="button"
            className={styles.carouselButton}
            aria-label="Projetos anteriores"
            onClick={() => scrollProjects('left')}
          >
            <FiChevronLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            className={styles.carouselButton}
            aria-label="Próximos projetos"
            onClick={() => scrollProjects('right')}
          >
            <FiChevronRight aria-hidden="true" />
          </button>
        </div>
      </div>

      <motion.div
        ref={carouselRef}
        className={styles.projectGrid}
        role="region"
        aria-label="Catálogo de projetos"
        tabIndex={0}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
      >
        {projects.map((project) => (
          <motion.button
            type="button"
            className={styles.card}
            key={project.title}
            variants={itemVariants}
            whileHover={{ y: -6 }}
            onClick={() => setSelectedProject(project)}
            aria-label={`Ver detalhes de ${project.title}`}
          >
            <img src={project.image} alt="" className={styles.image} />
            <div className={styles.cardContent}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <span className={styles.cardAction}>Ver detalhes</span>
            </div>
          </motion.button>
        ))}
      </motion.div>

      <dialog
        ref={dialogRef}
        className={styles.projectDialog}
        aria-labelledby="project-dialog-title"
        onCancel={() => setSelectedProject(null)}
        onClose={() => setSelectedProject(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setSelectedProject(null);
        }}
      >
        {selectedProject && (
          <div className={styles.dialogContent}>
            <button
              type="button"
              className={styles.closeButton}
              aria-label="Fechar detalhes do projeto"
              onClick={() => setSelectedProject(null)}
            >
              <FiX aria-hidden="true" />
            </button>
            <img
              src={selectedProject.image}
              alt=""
              className={styles.dialogImage}
            />
            <div className={styles.dialogBody}>
              <span className={styles.eyebrow}>PROJETO EM DESTAQUE</span>
              <h3 id="project-dialog-title">{selectedProject.title}</h3>
              <p>{selectedProject.description}</p>
              <div className={styles.projectMetadata}>
                <div>
                  <h4>Linguagens</h4>
                  <div className={styles.technologies}>
                    {selectedProject.languages.map((language) => (
                      <span key={language}>{language}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <h4>Tecnologias e conceitos</h4>
                  <div className={styles.technologies}>
                    {selectedProject.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>
                </div>
              </div>
              <div className={styles.dialogLinks}>
                <a href={selectedProject.github} target="_blank" rel="noreferrer">
                  <FaGithub aria-hidden="true" />
                  Ver no GitHub
                </a>
                {selectedProject.demo && (
                  <a href={selectedProject.demo} target="_blank" rel="noreferrer">
                    <FiExternalLink aria-hidden="true" />
                    Abrir demonstração
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}