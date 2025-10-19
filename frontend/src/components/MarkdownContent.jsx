import { styled } from '@mui/material/styles';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import 'highlight.js/styles/github-dark.css';

const StyledMarkdown = styled('div')(({ theme }) => ({
  color: theme.palette.text.primary,
  lineHeight: 1.8,
  wordWrap: 'break-word',

  // Headings
  '& h1': {
    fontSize: '2rem',
    fontWeight: 700,
    marginTop: theme.spacing(3),
    marginBottom: theme.spacing(2),
    lineHeight: 1.3,
    borderBottom: `2px solid ${theme.palette.divider}`,
    paddingBottom: theme.spacing(1),
  },
  '& h2': {
    fontSize: '1.5rem',
    fontWeight: 700,
    marginTop: theme.spacing(2.5),
    marginBottom: theme.spacing(1.5),
    lineHeight: 1.3,
    borderBottom: `1px solid ${theme.palette.divider}`,
    paddingBottom: theme.spacing(0.5),
  },
  '& h3': {
    fontSize: '1.25rem',
    fontWeight: 600,
    marginTop: theme.spacing(2),
    marginBottom: theme.spacing(1),
    lineHeight: 1.3,
  },
  '& h4, & h5, & h6': {
    fontSize: '1.1rem',
    fontWeight: 600,
    marginTop: theme.spacing(1.5),
    marginBottom: theme.spacing(1),
    lineHeight: 1.3,
  },

  // Paragraphs
  '& p': {
    marginTop: theme.spacing(1),
    marginBottom: theme.spacing(1),
  },

  // Links
  '& a': {
    color: theme.palette.primary.main,
    textDecoration: 'none',
    '&:hover': {
      textDecoration: 'underline',
    },
  },

  // Lists
  '& ul, & ol': {
    marginTop: theme.spacing(1),
    marginBottom: theme.spacing(1),
    paddingLeft: theme.spacing(3),
  },
  '& li': {
    marginTop: theme.spacing(0.5),
    marginBottom: theme.spacing(0.5),
  },
  '& li > p': {
    marginTop: 0,
    marginBottom: 0,
  },

  // Code blocks
  '& pre': {
    backgroundColor: theme.palette.mode === 'dark' ? '#1e1e1e' : '#f6f8fa',
    border: `1px solid ${theme.palette.divider}`,
    borderRadius: theme.shape.borderRadius,
    padding: theme.spacing(2),
    overflowX: 'auto',
    marginTop: theme.spacing(2),
    marginBottom: theme.spacing(2),
    fontSize: '0.875rem',
  },
  '& code': {
    fontFamily: '"Fira Code", "Courier New", monospace',
  },
  '& pre code': {
    backgroundColor: 'transparent',
    padding: 0,
    border: 'none',
    borderRadius: 0,
  },
  '& :not(pre) > code': {
    backgroundColor: theme.palette.mode === 'dark' ? '#2d2d2d' : '#f0f0f0',
    color: theme.palette.mode === 'dark' ? '#e06c75' : '#d73a49',
    padding: '2px 6px',
    borderRadius: 3,
    fontSize: '0.875em',
    border: `1px solid ${theme.palette.divider}`,
  },

  // Blockquotes
  '& blockquote': {
    borderLeft: `4px solid ${theme.palette.primary.main}`,
    paddingLeft: theme.spacing(2),
    marginLeft: 0,
    marginTop: theme.spacing(2),
    marginBottom: theme.spacing(2),
    color: theme.palette.text.secondary,
    fontStyle: 'italic',
  },

  // Tables
  '& table': {
    borderCollapse: 'collapse',
    width: '100%',
    marginTop: theme.spacing(2),
    marginBottom: theme.spacing(2),
    border: `1px solid ${theme.palette.divider}`,
  },
  '& th, & td': {
    padding: theme.spacing(1.5),
    textAlign: 'left',
    borderBottom: `1px solid ${theme.palette.divider}`,
  },
  '& th': {
    backgroundColor: theme.palette.mode === 'dark' ? '#2d2d2d' : '#f6f8fa',
    fontWeight: 600,
  },
  '& tr:last-child td': {
    borderBottom: 'none',
  },

  // Horizontal rule
  '& hr': {
    border: 'none',
    borderTop: `2px solid ${theme.palette.divider}`,
    marginTop: theme.spacing(3),
    marginBottom: theme.spacing(3),
  },

  // Images
  '& img': {
    maxWidth: '100%',
    height: 'auto',
    borderRadius: theme.shape.borderRadius,
    marginTop: theme.spacing(2),
    marginBottom: theme.spacing(2),
  },

  // Task lists (GFM)
  '& .contains-task-list': {
    listStyle: 'none',
    paddingLeft: theme.spacing(2),
  },
  '& .task-list-item': {
    display: 'flex',
    alignItems: 'flex-start',
  },
  '& .task-list-item input[type="checkbox"]': {
    marginRight: theme.spacing(1),
    marginTop: '4px',
  },
}));

const MarkdownContent = ({ children }) => {
  return (
    <StyledMarkdown>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight]}
      >
        {children}
      </ReactMarkdown>
    </StyledMarkdown>
  );
};

export default MarkdownContent;
