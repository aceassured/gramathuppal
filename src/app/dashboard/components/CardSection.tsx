import DashboardCard from './DashboardCard';

const CardSection = ({
  cards,
  loading = false,
  count
}: {
  cards: any[];
  loading?: boolean;
  count?: number
}) => {
  const skeletonCount = count; // You can adjust this number
  const skeletonCards = new Array(skeletonCount).fill(null);

  return (
    <div className="flex flex-wrap ssm:justify-center sm:justify-start gap-4 sm:gap-6 md:gap-[30px] lg:gap-[34px] mt-5 w-full">
      {loading
        ? skeletonCards.map((_, index) => <DashboardCard key={index} loading />)
        : cards.map((item, index) => <DashboardCard key={index} {...item} />)}
    </div>
  );
};

export default CardSection;
