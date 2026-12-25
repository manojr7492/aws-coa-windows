# StudioTablesCheck

The tables and columns the draft's mapping reads that the approved source catalog does not have, checked as the version publish checks them; a column is compared without its SQL quotes and case-insensitively.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**checked** | **bool** | False when the draft has no mapping to check. | [optional] 
**missing** | **List[str]** | Missing tables. | [optional] 
**missing_columns** | [**List[MissingMappedColumn]**](MissingMappedColumn.md) | Mapped columns that the catalog does not have, in the tables it has, each with the terms that read it. | [optional] 
**error** | **str** | Why the section could not be checked; absent when it was. | [optional] 
**error_code** | **str** | The code of &#x60;error&#x60;, &#x60;TABLES_UNREADABLE&#x60;; absent when it was checked. | [optional] 

## Example

```python
from coa_control_plane_server.models.studio_tables_check import StudioTablesCheck

# TODO update the JSON string below
json = "{}"
# create an instance of StudioTablesCheck from a JSON string
studio_tables_check_instance = StudioTablesCheck.from_json(json)
# print the JSON string representation of the object
print(StudioTablesCheck.to_json())

# convert the object into a dict
studio_tables_check_dict = studio_tables_check_instance.to_dict()
# create an instance of StudioTablesCheck from a dict
studio_tables_check_from_dict = StudioTablesCheck.from_dict(studio_tables_check_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


