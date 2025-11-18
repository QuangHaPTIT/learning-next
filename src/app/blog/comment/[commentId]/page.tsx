
interface Props {
  params: {commentId: string | number};
}

export const generateMetadata =async ({ params} : Props) => {
  const {commentId} = await params;
  return {
    title: `Comment Detail Page ${commentId}`,
    description: 'This is the comment detail page',
  };
};

const PageCommentId = async ({params} : Props) => {
    const {commentId} = await params;
    console.log("Comment ID:", commentId);
  return (
    <div>This is page comment with ID</div>
  )
}

export default PageCommentId;