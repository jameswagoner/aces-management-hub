 import { useState } from "react";
 import { Plus, Trash2, GripVertical, ChevronDown, ChevronUp } from "lucide-react";
 import { Button } from "@/components/ui/button";
 import { Input } from "@/components/ui/input";
 import { Label } from "@/components/ui/label";
 import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
 import { Card, CardContent } from "@/components/ui/card";
 import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
 import { Question } from "@/types/video";
 
 interface QuestionEditorProps {
   questions: Question[];
   onChange: (questions: Question[]) => void;
 }
 
 export function QuestionEditor({ questions, onChange }: QuestionEditorProps) {
   const [expandedId, setExpandedId] = useState<string | null>(null);
 
   const addQuestion = () => {
     const newQuestion: Question = {
       id: crypto.randomUUID(),
       question: "",
       choices: [
         { id: crypto.randomUUID(), text: "" },
         { id: crypto.randomUUID(), text: "" },
       ],
       correctAnswer: "",
     };
     onChange([...questions, newQuestion]);
     setExpandedId(newQuestion.id);
   };
 
   const updateQuestion = (id: string, updates: Partial<Question>) => {
     onChange(questions.map(q => q.id === id ? { ...q, ...updates } : q));
   };
 
   const deleteQuestion = (id: string) => {
     onChange(questions.filter(q => q.id !== id));
   };
 
   const addChoice = (questionId: string) => {
     const question = questions.find(q => q.id === questionId);
     if (!question || question.choices.length >= 6) return;
     
     const newChoices = [...question.choices, { id: crypto.randomUUID(), text: "" }];
     updateQuestion(questionId, { choices: newChoices });
   };
 
   const updateChoice = (questionId: string, choiceId: string, text: string) => {
     const question = questions.find(q => q.id === questionId);
     if (!question) return;
     
     const newChoices = question.choices.map(c => c.id === choiceId ? { ...c, text } : c);
     updateQuestion(questionId, { choices: newChoices });
   };
 
   const deleteChoice = (questionId: string, choiceId: string) => {
     const question = questions.find(q => q.id === questionId);
     if (!question || question.choices.length <= 2) return;
     
     const newChoices = question.choices.filter(c => c.id !== choiceId);
     const correctAnswer = question.correctAnswer === choiceId ? "" : question.correctAnswer;
     updateQuestion(questionId, { choices: newChoices, correctAnswer });
   };
 
   const moveQuestion = (index: number, direction: 'up' | 'down') => {
     const newIndex = direction === 'up' ? index - 1 : index + 1;
     if (newIndex < 0 || newIndex >= questions.length) return;
     
     const newQuestions = [...questions];
     [newQuestions[index], newQuestions[newIndex]] = [newQuestions[newIndex], newQuestions[index]];
     onChange(newQuestions);
   };
 
   return (
     <div className="space-y-4">
       <div className="flex items-center justify-between">
         <Label className="text-base font-medium">Q&A</Label>
         <Button type="button" variant="outline" size="sm" onClick={addQuestion}>
           <Plus className="mr-2 h-4 w-4" />
           Add Question
         </Button>
       </div>
 
       {questions.length === 0 ? (
         <div className="rounded-lg border-2 border-dashed p-6 text-center text-muted-foreground">
           <p>No questions added yet</p>
           <p className="text-sm">Click "Add Question" to create a quiz</p>
         </div>
       ) : (
         <div className="space-y-3">
           {questions.map((question, index) => (
             <Collapsible
               key={question.id}
               open={expandedId === question.id}
               onOpenChange={(open) => setExpandedId(open ? question.id : null)}
             >
               <Card>
                 <CollapsibleTrigger asChild>
                   <div className="flex items-center gap-2 p-4 cursor-pointer hover:bg-muted/50">
                     <GripVertical className="h-4 w-4 text-muted-foreground" />
                     <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-xs font-medium text-primary">
                       {index + 1}
                     </span>
                     <span className="flex-1 truncate font-medium">
                       {question.question || "Untitled Question"}
                     </span>
                     <div className="flex items-center gap-1">
                       <Button
                         type="button"
                         variant="ghost"
                         size="icon"
                         className="h-7 w-7"
                         onClick={(e) => { e.stopPropagation(); moveQuestion(index, 'up'); }}
                         disabled={index === 0}
                       >
                         <ChevronUp className="h-4 w-4" />
                       </Button>
                       <Button
                         type="button"
                         variant="ghost"
                         size="icon"
                         className="h-7 w-7"
                         onClick={(e) => { e.stopPropagation(); moveQuestion(index, 'down'); }}
                         disabled={index === questions.length - 1}
                       >
                         <ChevronDown className="h-4 w-4" />
                       </Button>
                       <Button
                         type="button"
                         variant="ghost"
                         size="icon"
                         className="h-7 w-7 text-destructive"
                         onClick={(e) => { e.stopPropagation(); deleteQuestion(question.id); }}
                       >
                         <Trash2 className="h-4 w-4" />
                       </Button>
                     </div>
                   </div>
                 </CollapsibleTrigger>
                 <CollapsibleContent>
                   <CardContent className="pt-0 pb-4 space-y-4">
                     <div className="space-y-2">
                       <Label>Question Text</Label>
                       <Input
                         value={question.question}
                         onChange={(e) => updateQuestion(question.id, { question: e.target.value })}
                         placeholder="Enter your question..."
                       />
                     </div>
 
                     <div className="space-y-2">
                       <div className="flex items-center justify-between">
                         <Label>Answer Choices</Label>
                         <Button
                           type="button"
                           variant="ghost"
                           size="sm"
                           onClick={() => addChoice(question.id)}
                           disabled={question.choices.length >= 6}
                         >
                           <Plus className="mr-1 h-3 w-3" />
                           Add Choice
                         </Button>
                       </div>
                       
                       <RadioGroup
                         value={question.correctAnswer}
                         onValueChange={(value) => updateQuestion(question.id, { correctAnswer: value })}
                       >
                         <div className="space-y-2">
                           {question.choices.map((choice, choiceIndex) => (
                             <div key={choice.id} className="flex items-center gap-2">
                               <RadioGroupItem value={choice.id} id={choice.id} />
                               <Input
                                 value={choice.text}
                                 onChange={(e) => updateChoice(question.id, choice.id, e.target.value)}
                                 placeholder={`Choice ${choiceIndex + 1}`}
                                 className="flex-1"
                               />
                               <Button
                                 type="button"
                                 variant="ghost"
                                 size="icon"
                                 className="h-8 w-8"
                                 onClick={() => deleteChoice(question.id, choice.id)}
                                 disabled={question.choices.length <= 2}
                               >
                                 <Trash2 className="h-4 w-4" />
                               </Button>
                             </div>
                           ))}
                         </div>
                       </RadioGroup>
                       <p className="text-xs text-muted-foreground">
                         Select the radio button next to the correct answer
                       </p>
                     </div>
                   </CardContent>
                 </CollapsibleContent>
               </Card>
             </Collapsible>
           ))}
         </div>
       )}
     </div>
   );
 }