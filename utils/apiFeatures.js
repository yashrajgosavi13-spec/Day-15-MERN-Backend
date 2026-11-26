
class APIFeatures {
    constructor(query, queryString) {
        this.query = query;
        this.queryString = queryString;
    }

    // Search by Employee Name
    search() {
        if (this.queryString.search) {
            this.query = this.query.find({
                fullName: {
                    $regex: this.queryString.search,
                    $options: 'i'
                }
            });
        }

        return this;
    }

    // Filter by Department and Status
    filter() {
        const queryObj = { ...this.queryString };

        const excludedFields = [
            'search',
            'sort',
            'page',
            'limit'
        ];

        excludedFields.forEach(field => delete queryObj[field]);

        this.query = this.query.find(queryObj);

        return this;
    }

    // Sort by Salary or Joining Date
    sort() {
        if (this.queryString.sort) {
            this.query = this.query.sort(
                this.queryString.sort
            );
        } else {
            this.query = this.query.sort('-createdAt');
        }

        return this;
    }

    // Pagination
    paginate() {
        const page = Number(this.queryString.page) || 1;
        const limit = Number(this.queryString.limit) || 10;

        const skip = (page - 1) * limit;

        this.query = this.query.skip(skip).limit(limit);

        return this;
    }
}

module.exports = APIFeatures;
