
import { Subject, Chapter, ChapterStatus } from '../types';

export const INITIAL_SYLLABUS: Chapter[] = [
  // Biology Class 11
  { id: 'bio-11-1', name: 'The Living World', subject: Subject.Biology, class: 11, status: ChapterStatus.NotStarted, revisions: 0 },
  { id: 'bio-11-2', name: 'Biological Classification', subject: Subject.Biology, class: 11, status: ChapterStatus.NotStarted, revisions: 0 },
  { id: 'bio-11-3', name: 'Plant Kingdom', subject: Subject.Biology, class: 11, status: ChapterStatus.NotStarted, revisions: 0 },
  { id: 'bio-11-4', name: 'Animal Kingdom', subject: Subject.Biology, class: 11, status: ChapterStatus.NotStarted, revisions: 0 },
  { id: 'bio-11-5', name: 'Cell: The Unit of Life', subject: Subject.Biology, class: 11, status: ChapterStatus.NotStarted, revisions: 0 },
  { id: 'bio-11-6', name: 'Photosynthesis in Higher Plants', subject: Subject.Biology, class: 11, status: ChapterStatus.NotStarted, revisions: 0 },
  
  // Physics Class 11
  { id: 'phy-11-1', name: 'Units and Measurements', subject: Subject.Physics, class: 11, status: ChapterStatus.NotStarted, revisions: 0 },
  { id: 'phy-11-2', name: 'Motion in a Straight Line', subject: Subject.Physics, class: 11, status: ChapterStatus.NotStarted, revisions: 0 },
  { id: 'phy-11-3', name: 'Laws of Motion', subject: Subject.Physics, class: 11, status: ChapterStatus.NotStarted, revisions: 0 },
  { id: 'phy-11-4', name: 'Work, Energy and Power', subject: Subject.Physics, class: 11, status: ChapterStatus.NotStarted, revisions: 0 },
  { id: 'phy-11-5', name: 'Thermodynamics', subject: Subject.Physics, class: 11, status: ChapterStatus.NotStarted, revisions: 0 },

  // Chemistry Class 11
  { id: 'che-11-1', name: 'Some Basic Concepts of Chemistry', subject: Subject.Chemistry, class: 11, status: ChapterStatus.NotStarted, revisions: 0 },
  { id: 'che-11-2', name: 'Structure of Atom', subject: Subject.Chemistry, class: 11, status: ChapterStatus.NotStarted, revisions: 0 },
  { id: 'che-11-3', name: 'Chemical Bonding', subject: Subject.Chemistry, class: 11, status: ChapterStatus.NotStarted, revisions: 0 },
  { id: 'che-11-4', name: 'Organic Chemistry: Basic Principles', subject: Subject.Chemistry, class: 11, status: ChapterStatus.NotStarted, revisions: 0 },
  
  // Biology Class 12
  { id: 'bio-12-1', name: 'Sexual Reproduction in Flowering Plants', subject: Subject.Biology, class: 12, status: ChapterStatus.NotStarted, revisions: 0 },
  { id: 'bio-12-2', name: 'Principles of Inheritance and Variation', subject: Subject.Biology, class: 12, status: ChapterStatus.NotStarted, revisions: 0 },
  { id: 'bio-12-3', name: 'Molecular Basis of Inheritance', subject: Subject.Biology, class: 12, status: ChapterStatus.NotStarted, revisions: 0 },

  // Physics Class 12
  { id: 'phy-12-1', name: 'Electrostatics', subject: Subject.Physics, class: 12, status: ChapterStatus.NotStarted, revisions: 0 },
  { id: 'phy-12-2', name: 'Current Electricity', subject: Subject.Physics, class: 12, status: ChapterStatus.NotStarted, revisions: 0 },
  { id: 'phy-12-3', name: 'Optics', subject: Subject.Physics, class: 12, status: ChapterStatus.NotStarted, revisions: 0 },

  // Chemistry Class 12
  { id: 'che-12-1', name: 'Solutions', subject: Subject.Chemistry, class: 12, status: ChapterStatus.NotStarted, revisions: 0 },
  { id: 'che-12-2', name: 'Chemical Kinetics', subject: Subject.Chemistry, class: 12, status: ChapterStatus.NotStarted, revisions: 0 },
  { id: 'che-12-3', name: 'Aldehydes, Ketones and Carboxylic Acids', subject: Subject.Chemistry, class: 12, status: ChapterStatus.NotStarted, revisions: 0 },
];
