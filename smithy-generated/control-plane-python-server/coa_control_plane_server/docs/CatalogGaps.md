# CatalogGaps

The tables and columns an ontology version's mapping reads that the namespace's approved source catalog does not have: queries that read them fail while the version is active. They are checked as the version publish checks them; a column is compared without its SQL quotes and case-insensitively. A source whose re-scan waits for review is not in the approved catalog until it is approved again, so its tables read as missing meanwhile.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**missing_tables** | **List[str]** | Mapped tables the catalog does not have, each as the mapping&#39;s &#x60;rr:tableName&#x60; writes it. | 
**missing_columns** | [**List[MissingMappedColumn]**](MissingMappedColumn.md) | Mapped columns the catalog does not have, in the tables it has. | 
**error** | **str** | Fixed message (\&quot;The source catalog could not be checked.\&quot;) when the catalog could not be read, or not within 8 seconds, or at once while four other checks are running, in which case both lists are empty; absent when it was checked. | [optional] 
**error_code** | **str** | The code of &#x60;error&#x60;, &#x60;CATALOG_UNREADABLE&#x60;; absent when the catalog was checked. | [optional] 

## Example

```python
from coa_control_plane_server.models.catalog_gaps import CatalogGaps

# TODO update the JSON string below
json = "{}"
# create an instance of CatalogGaps from a JSON string
catalog_gaps_instance = CatalogGaps.from_json(json)
# print the JSON string representation of the object
print(CatalogGaps.to_json())

# convert the object into a dict
catalog_gaps_dict = catalog_gaps_instance.to_dict()
# create an instance of CatalogGaps from a dict
catalog_gaps_from_dict = CatalogGaps.from_dict(catalog_gaps_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


