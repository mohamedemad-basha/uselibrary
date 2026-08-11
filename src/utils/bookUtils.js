export const BOOK_STATUS = {
  WANT_TO_READ: "Want to Read",
  READING: "Reading",
  READ: "Read",
};

export const STATUS_ORDER = {
  [BOOK_STATUS.WANT_TO_READ]: 1,
  [BOOK_STATUS.READING]: 2,
  [BOOK_STATUS.READ]: 3,
};

export function getStatusFromPage(currentPage, pages) {
  if (currentPage <= 0) return BOOK_STATUS.WANT_TO_READ;
  if (currentPage >= pages) return BOOK_STATUS.READ;
  return BOOK_STATUS.READING;
}

export function normalizeBookProgress(status, pages, currentPage = 0) {
  const totalPages = Number(pages);

  if (!Number.isInteger(totalPages) || totalPages <= 0) {
    return null;
  }

  if (status === BOOK_STATUS.WANT_TO_READ) {
    return {
      status: BOOK_STATUS.WANT_TO_READ,
      currentPage: 0,
      pages: totalPages,
    };
  }

  if (status === BOOK_STATUS.READ) {
    return {
      status: BOOK_STATUS.READ,
      currentPage: totalPages,
      pages: totalPages,
    };
  }

  // status === READING
  if (totalPages < 2) {
    // A book with fewer than 2 pages can't have a page "in progress"
    return {
      status: BOOK_STATUS.READ,
      currentPage: totalPages,
      pages: totalPages,
    };
  }

  let page = Number(currentPage);
  if (!Number.isInteger(page)) page = 1;
  page = Math.min(Math.max(page, 0), totalPages);

  return {
    status: getStatusFromPage(page, totalPages),
    currentPage: page,
    pages: totalPages,
  };
}

export function getProgress(currentPage, pages) {
  if (!pages || pages <= 0) return 0;

  return Math.round((currentPage / pages) * 100);
}

export function getStatusClass(status) {
  return `status-${status.replaceAll(" ", "-")}`;
}

export function isValidBookData({ title, author, image, pages }) {
  return (
    title.trim() &&
    author.trim() &&
    image.trim() &&
    Number.isInteger(Number(pages)) &&
    Number(pages) > 0
  );
}
