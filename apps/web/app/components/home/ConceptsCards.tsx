import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
interface CardsProps{
    title:string;
    content:string;
}
function ConceptsCards({title,content}:CardsProps) {
  return (
    <Card className="p-2">
      <CardHeader>
        <CardTitle>
          <p>{title}</p>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p>{content}</p>
      </CardContent>
    </Card>
  );
}

export default ConceptsCards;
