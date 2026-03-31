import { prisma } from "../index.js"

export const createListing = async (req, res) => {
    const {
        title,
        description,
        imageSrc,
        category,
        roomCount,
        bathroomCount,
        guestCount,
        location,
        price
    } = req.body
    console.log("req.user.userId", req.user.userId)
    const listing = await prisma.listing.create({
        data: {
            title,
            description,
            imageSrc,
            category,
            roomCount,
            bathroomCount,
            guestCount,
            locationValue: location.value,
            price: parseInt(price),
            userId: req.user.userId
        }
    })

    return res.status(201).json(listing)
}

export const getListings = async (req, res) => {
    const {
        userId,
        guestCount,
        roomCount,
        bathroomCount,
        startDate,
        endDate,
        locationValue,
        category
    } = req.query

    const query = {}

    if (userId) query.userId = parseInt(userId)
    if (category) query.category = category
    if (locationValue) query.locationValue = locationValue
    if (roomCount) query.roomCount = { gte: +roomCount }
    if (guestCount) query.guestCount = { gte: +guestCount }
    if (bathroomCount) query.bathroomCount = { gte: +bathroomCount }


    if (startDate && endDate) {
        query.NOT = {
            reservations: {
                some: {
                    OR: [
                        { endDate: { gte: startDate }, startDate: { lte: startDate } },
                        { startDate: { lte: endDate }, endDate: { gte: endDate } },
                    ]
                }
            }
        }
    }

    const listings = await prisma.listing.findMany({
        where: query,
        orderBy: { createdAt: 'desc' }
    })

    return res.status(200).json(listings)

}


export const deleteListing = async (req, res) => {
    const { id } = req.params

    await prisma.listing.delete({
        where: { id: parseInt(id) }
    })
    return res.status(200).json({ deleted: true })
}

export const getListingById = async (req, res) => {
    const { listingId } = req.params
    const listing = await prisma.listing.findUnique({
        where: { id: parseInt(listingId) },
        include: { user: true }
    })

    if (!listing) {
        return res.status(404).json({ message: 'Listing not found' })
    }

    return res.status(200).json({
        ...listing,
        user: {
            id: listing.user.id,
            name: listing.user.name,
            email: listing.user.email,
            image: listing.user.image
        }
    })
}