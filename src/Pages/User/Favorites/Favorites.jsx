import Header from "../../../Components/Header.jsx";
import SignInRequired from "../../../Components/SignInRequired.jsx";
import FilterTabs from "../../../Components/FilterTabs.jsx";
import { useAuth } from "../../../Context/Auth/AuthContext.js";
import useFavoriteStadiums from "../../../Hooks/useFavoriteStadiums.jsx";
import FavoritesEmpty from "./FavoritesEmpty.jsx";
import FavoritesList from "./FavoritesList.jsx";

const PAGE_PADDING = "w-full px-[16px] sm:px-[24px] lg:px-[36px] py-[32px]";

export default function Favorites() {
  const { user } = useAuth();
  const {
    loading,
    hasNoFavorites,
    visible,
    tabItems,
    currentFilter,
    setActiveFilter,
    toggleFavorite,
  } = useFavoriteStadiums();

  if (!user) {
    return (
      <main className={PAGE_PADDING}>
        <SignInRequired
          title="See your favorites"
          message="Save the stadiums you love and book your next game in seconds."
        />
      </main>
    );
  }

  if (loading) {
    return (
      <main className={`${PAGE_PADDING} flex flex-col gap-[32px]`}>
        <Header title="Favorites" />
        <p className="py-[60px] text-center text-[15px] text-[#64748B]">
          Loading your favorites...
        </p>
      </main>
    );
  }

  return (
    <main className={`${PAGE_PADDING} flex flex-col gap-[32px] mb-[100px]`}>
      <Header title="Favorites" />

      <FilterTabs
        items={tabItems}
        activeKey={currentFilter}
        onChange={setActiveFilter}
        className="flex-wrap"
        buttonClassName="h-[30px] px-[18px] text-[14px] font-semibold"
      />

      {hasNoFavorites ? (
        <FavoritesEmpty />
      ) : (
        <FavoritesList stadiums={visible} onToggleFavorite={toggleFavorite} />
      )}
    </main>
  );
}
