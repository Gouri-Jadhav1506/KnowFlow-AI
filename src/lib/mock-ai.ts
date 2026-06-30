// src/lib/mock-ai.ts
import { ChatMessage, DocumentSource } from '../types';
import { mockDocuments } from './mock-data';

interface SearchAndAnswer {
  sources: DocumentSource[];
  answer: string;
  suggestedQuestions: string[];
}

export function generateRagResponse(prompt: string): SearchAndAnswer {
  const query = prompt.toLowerCase();

  // Search logic simulation
  const matchedDocs = mockDocuments.filter(doc => {
    return (
      doc.title.toLowerCase().includes(query) ||
      doc.description.toLowerCase().includes(query) ||
      doc.category.toLowerCase().includes(query) ||
      doc.excerpt.toLowerCase().includes(query) ||
      doc.tags.some(tag => tag.name.toLowerCase().includes(query))
    );
  });

  // Default fallback if no documents match
  if (matchedDocs.length === 0) {
    return {
      sources: [],
      answer: "I couldn't find any documents in the knowledge base matching your query. I am an assistant trained on your uploaded files. To get started, try uploading documents regarding security, remote work policies, or deployment procedures, and I will be happy to answer your questions using them as context.",
      suggestedQuestions: [
        "What documents are uploaded?",
        "What is the Enterprise Security Policy?",
        "How do I deploy microservices?"
      ]
    };
  }

  // Construct source citations
  const sources: DocumentSource[] = matchedDocs.map((doc, idx) => ({
    id: `src-${doc.id}-${idx}`,
    documentId: doc.id,
    documentTitle: doc.title,
    excerpt: doc.excerpt,
    pageNumber: doc.pageCount ? Math.floor(Math.random() * doc.pageCount) + 1 : undefined,
    relevanceScore: Math.round((0.85 + (0.15 / (idx + 1))) * 100),
    fileType: doc.fileType
  }));

  // Custom responses for demo interactions
  if (query.includes('security') || query.includes('soc2') || query.includes('password') || query.includes('encryption')) {
    return {
      sources: sources.filter(s => s.documentTitle.includes('Security')),
      answer: `According to our **Enterprise Security Policy 2026**, here are the key guidelines:

1. **Device Encryption**: All corporate devices must enforce full disk encryption using **FileVault** (for macOS) or **BitLocker** (for Windows).
2. **Password Complexity**: Passwords must be at least **16 characters** long and must include characters from at least three character groups (uppercase, lowercase, numbers, special characters).
3. **Password Rotations**: Automated rotations are enforced regularly for sensitive system users.

Please check the linked source document for details on security response incident protocols.`,
      suggestedQuestions: [
        "How do I report a security incident?",
        "Are vendor assessments required for new tools?",
        "What are our audit report findings?"
      ]
    };
  }

  if (query.includes('remote') || query.includes('pto') || query.includes('handbook') || query.includes('stipend') || query.includes('benefit')) {
    return {
      sources: sources.filter(s => s.documentTitle.includes('Handbook')),
      answer: `Our current **Employee Handbook v4** details the remote workspace stipend and leave guidelines:

- **Home Office Stipend**: Every full-time employee is eligible for a **$1,000 workspace stipend** to purchase chairs, desks, monitors, or other home office equipment.
- **PTO Policy**: We run an **unlimited PTO** scheme, recommending a minimum of **20 days** of time off annually to ensure a healthy work-life balance.
- **Wellness**: Healthcare plan documentation details full medical coverage starting from day one of employment.

You can request stipends directly through our HR portal under the Expense Management section.`,
      suggestedQuestions: [
        "How do I submit an expense claim?",
        "Is there an audit report on expenses?",
        "What are the office hours?"
      ]
    };
  }

  if (query.includes('deploy') || query.includes('kubernetes') || query.includes('helm') || query.includes('eks')) {
    return {
      sources: sources.filter(s => s.documentTitle.includes('Kubernetes')),
      answer: `To deploy the KnowFlow microservices stack on AWS EKS using Helm, follow these guidelines from the **Kubernetes Deployment Guide**:

1. Run the command: \`helm upgrade --install knowflow-stack ./helm -f values-prod.yaml\`
2. Verify that the ingress controller is correctly pointing to the AWS ALB.
3. Confirm that ACM (AWS Certificate Manager) SSL/TLS certificates are loaded correctly.
4. Ensure TLS rotators are active in the cluster namespaces.

Ensure that dev namespaces do not overlap with production configurations.`,
      suggestedQuestions: [
        "How do I rotate ingress certificates?",
        "What AWS region is EKS hosted in?",
        "Are there any vendor risk credentials for AWS?"
      ]
    };
  }

  // General fallback using matched doc descriptions
  const primaryDoc = matchedDocs[0];
  return {
    sources: [sources[0]],
    answer: `I found a document matching your request: **${primaryDoc.title}**.

Here is what is documented regarding your query:
> "${primaryDoc.excerpt}"

This falls under the category of **${primaryDoc.category}** and was indexed on **${primaryDoc.indexedAt?.toLocaleDateString() || 'recently'}**. If you require details beyond this snippet, you can open the file in the Knowledge Base dashboard.`,
    suggestedQuestions: [
      "Can you summarize this entire document?",
      "Who uploaded this document?",
      "Show all documents in this category."
    ]
  };
}

/**
 * Simulates a streaming response for the chatbot.
 * Fires callbacks with chunks of the answer.
 */
export function streamRagResponse(
  prompt: string,
  onChunk: (text: string) => void,
  onComplete: (completedMessage: ChatMessage) => void
) {
  const responseData = generateRagResponse(prompt);
  const words = responseData.answer.split(' ');
  let currentText = '';
  let index = 0;

  const interval = setInterval(() => {
    if (index < words.length) {
      currentText += (index === 0 ? '' : ' ') + words[index];
      onChunk(currentText);
      index++;
    } else {
      clearInterval(interval);
      onComplete({
        id: `msg-ai-${Date.now()}`,
        role: 'assistant',
        content: responseData.answer,
        timestamp: new Date(),
        sources: responseData.sources
      });
    }
  }, 40); // 40ms per word creates a highly natural typewriter effect
}
